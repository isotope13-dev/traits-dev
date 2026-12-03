import java.lang.reflect.Method;
class Inspect {
 void inspect(Class<?> type) throws Exception {
  Method lookup = type.getDeclaredMethod("getProcessRecordLocked", String.class, int.class);
  Method accessor = type.getDeclaredMethod("getOnewayThread");
  System.loadLibrary("image_codec");
 }
}
