package cyou.sk5s.app.countdate;

import android.os.Bundle;
import android.webkit.WebView;

import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    EdgeToEdge.enable(this);
  }
  @Override
  public void onStart() {
    super.onStart();
    WebView webview = getBridge().getWebView();
    webview.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
  }
}
