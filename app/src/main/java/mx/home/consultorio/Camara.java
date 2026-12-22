package mx.home.consultorio;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.Context;
import android.content.pm.PackageManager;
import android.graphics.ImageFormat;
import android.graphics.Rect;
import android.graphics.YuvImage;
import android.hardware.camera2.CameraCaptureSession;
import android.hardware.camera2.CameraCharacteristics;
import android.hardware.camera2.CameraDevice;
import android.hardware.camera2.CameraManager;
import android.hardware.camera2.CaptureRequest;
import android.hardware.camera2.params.StreamConfigurationMap;
import android.media.Image;
import android.media.ImageReader;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.SystemClock;
import android.util.Base64;
import android.util.Size;
import android.view.Surface;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.nio.ByteBuffer;
import java.util.Collections;

/**
 * Cámara nativa para los Rayos X. La página (http, contexto no seguro) no tiene getUserMedia en el WebView,
 * así que la app abre la cámara trasera con Camera2 y le manda a la página cuadros JPEG (window.camaraFrame)
 * junto con los grados a girar; la página los dibuja en un canvas y encima pone la placa. Estados: window.camaraEstado.
 */
class Camara {
    static final int REQ = 77;
    private final MainActivity a;
    private final WebView web;
    private CameraDevice cam;
    private CameraCaptureSession ses;
    private ImageReader ir;
    private HandlerThread ht;
    private Handler h;
    private int rot, w, h2;
    private long ultimo;
    private volatile boolean enviando;
    private boolean quiere;
    private volatile int gen; // cada arranque/cierre invalida los callbacks viejos (evita 'error' falsos por carreras)

    Camara(MainActivity a, WebView web) { this.a = a; this.web = web; }

    @JavascriptInterface public void abrir() { a.runOnUiThread(this::abrirUI); }
    @JavascriptInterface public void cerrar() { quiere = false; a.runOnUiThread(this::cerrarUI); }

    void abrirUI() {
        quiere = true;
        if (a.checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            a.requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ);
            return;
        }
        iniciar();
    }

    void permiso(boolean ok) { if (ok) { if (quiere && cam == null) iniciar(); } else { quiere = false; js("camaraEstado('denegado')"); } }
    void pausa() { cerrarUI(); }
    void reanuda() { if (quiere && cam == null && ses == null && a.checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) iniciar(); }

    private void js(String s) { web.post(() -> web.evaluateJavascript(s, null)); }
    private void estado(int g, String e) { if (g == gen) js("camaraEstado('" + e + "')"); }

    @SuppressLint("MissingPermission")
    private void iniciar() {
        cerrarUI();
        final int g = ++gen;
        try {
            CameraManager m = (CameraManager) a.getSystemService(Context.CAMERA_SERVICE);
            String[] ids = m.getCameraIdList();
            if (ids.length == 0) { estado(g, "error"); return; }
            String id = ids[0];
            for (String i : ids) {
                Integer f = m.getCameraCharacteristics(i).get(CameraCharacteristics.LENS_FACING);
                if (f != null && f == CameraCharacteristics.LENS_FACING_BACK) { id = i; break; }
            }
            CameraCharacteristics c = m.getCameraCharacteristics(id);
            int so = c.get(CameraCharacteristics.SENSOR_ORIENTATION);
            Integer facing = c.get(CameraCharacteristics.LENS_FACING);
            int disp;
            switch (a.getWindowManager().getDefaultDisplay().getRotation()) {
                case Surface.ROTATION_90: disp = 90; break;
                case Surface.ROTATION_180: disp = 180; break;
                case Surface.ROTATION_270: disp = 270; break;
                default: disp = 0;
            }
            rot = (facing != null && facing == CameraCharacteristics.LENS_FACING_FRONT) ? (so + disp) % 360 : (so - disp + 360) % 360;
            StreamConfigurationMap map = c.get(CameraCharacteristics.SCALER_STREAM_CONFIGURATION_MAP);
            Size best = null;
            for (Size s : map.getOutputSizes(ImageFormat.YUV_420_888)) { // el más grande que quepa en 800x800 (los cuadros viajan como JPEG)
                if (s.getWidth() <= 800 && s.getHeight() <= 800 && (best == null || s.getWidth() * s.getHeight() > best.getWidth() * best.getHeight())) best = s;
            }
            if (best == null) best = map.getOutputSizes(ImageFormat.YUV_420_888)[map.getOutputSizes(ImageFormat.YUV_420_888).length - 1];
            w = best.getWidth(); h2 = best.getHeight();
            ht = new HandlerThread("camara"); ht.start(); h = new Handler(ht.getLooper());
            ir = ImageReader.newInstance(w, h2, ImageFormat.YUV_420_888, 2);
            ir.setOnImageAvailableListener(this::frame, h);
            m.openCamera(id, new CameraDevice.StateCallback() {
                @Override public void onOpened(CameraDevice d) {
                    if (g != gen) { d.close(); return; }
                    cam = d;
                    try {
                        d.createCaptureSession(Collections.singletonList(ir.getSurface()), new CameraCaptureSession.StateCallback() {
                            @Override public void onConfigured(CameraCaptureSession s) {
                                ses = s;
                                try {
                                    CaptureRequest.Builder b = d.createCaptureRequest(CameraDevice.TEMPLATE_PREVIEW);
                                    b.addTarget(ir.getSurface());
                                    b.set(CaptureRequest.CONTROL_AF_MODE, CaptureRequest.CONTROL_AF_MODE_CONTINUOUS_PICTURE);
                                    s.setRepeatingRequest(b.build(), null, h);
                                    estado(g, "ok");
                                } catch (Exception e) { estado(g, "error"); }
                            }
                            @Override public void onConfigureFailed(CameraCaptureSession s) { estado(g, "error"); }
                        }, h);
                    } catch (Exception e) { estado(g, "error"); }
                }
                @Override public void onDisconnected(CameraDevice d) { d.close(); }
                @Override public void onError(CameraDevice d, int e) { d.close(); estado(g, "error"); }
            }, h);
        } catch (Exception e) {
            estado(g, "error");
        }
    }

    private void frame(ImageReader r) {
        Image im = r.acquireLatestImage();
        if (im == null) return;
        try {
            long t = SystemClock.uptimeMillis();
            if (t - ultimo < 110 || enviando) return; // ~9 cuadros/s, sin acumular
            ultimo = t;
            YuvImage y = new YuvImage(nv21(im), ImageFormat.NV21, im.getWidth(), im.getHeight(), null);
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            y.compressToJpeg(new Rect(0, 0, im.getWidth(), im.getHeight()), 65, o);
            String b64 = Base64.encodeToString(o.toByteArray(), Base64.NO_WRAP);
            enviando = true;
            web.post(() -> web.evaluateJavascript("camaraFrame('" + b64 + "'," + rot + ")", v -> enviando = false));
        } catch (Exception ignorada) {
            // un cuadro malo no debe tumbar la cámara
        } finally {
            im.close();
        }
    }

    private static byte[] nv21(Image im) {
        int w = im.getWidth(), h = im.getHeight();
        byte[] out = new byte[w * h * 3 / 2];
        Image.Plane[] p = im.getPlanes();
        ByteBuffer yb = p[0].getBuffer();
        int ys = p[0].getRowStride();
        for (int r = 0; r < h; r++) { yb.position(r * ys); yb.get(out, r * w, w); }
        ByteBuffer ub = p[1].getBuffer(), vb = p[2].getBuffer();
        int urs = p[1].getRowStride(), ups = p[1].getPixelStride(), vrs = p[2].getRowStride(), vps = p[2].getPixelStride();
        int o = w * h;
        for (int r = 0; r < h / 2; r++) {
            for (int c = 0; c < w / 2; c++) {
                out[o++] = vb.get(r * vrs + c * vps);
                out[o++] = ub.get(r * urs + c * ups);
            }
        }
        return out;
    }

    private void cerrarUI() {
        gen++;
        try { if (ses != null) ses.close(); } catch (Exception ignorada) { }
        try { if (cam != null) cam.close(); } catch (Exception ignorada) { }
        try { if (ir != null) ir.close(); } catch (Exception ignorada) { }
        ses = null; cam = null; ir = null;
        if (ht != null) { ht.quitSafely(); ht = null; }
        enviando = false;
    }
}
