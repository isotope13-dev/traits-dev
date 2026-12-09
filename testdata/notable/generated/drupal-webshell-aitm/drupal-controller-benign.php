<?php
namespace Drupal\safe_metrics\Controller;
use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\Response;

class SafeMetricsController extends ControllerBase {
    public function view() {
        $page = \Drupal::request()->query->get('page', '0');
        $limit = (int) $page;
        $status = shell_exec('uptime');
        return new Response('<pre>' . htmlspecialchars((string) $status) . " page=$limit</pre>");
    }
}
