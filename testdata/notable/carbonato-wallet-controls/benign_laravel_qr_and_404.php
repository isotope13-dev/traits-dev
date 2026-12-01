<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Jenssegers\Agent\Agent;

class ReleaseQrController extends Controller {
    public function downloadApk(Request $request) {
        $agent = new Agent();
        if ($agent->isDesktop()) {
            return view('download_qr');
        }
        $file = storage_path('app/releases/app.apk');
        if (!file_exists($file)) {
            abort(404);
        }
        return response()->download($file, 'app-' . Str::random(6) . '.apk', [
            'Content-Type' => 'application/vnd.android.package-archive',
        ]);
    }
}
