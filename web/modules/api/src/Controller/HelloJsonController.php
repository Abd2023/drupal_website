<?php

namespace Drupal\api\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;

/**
 * Returns a Hello World JSON response.
 */
class HelloJsonController
{

    /**
     * Hello endpoint.
     *
     * @return \Symfony\Component\HttpFoundation\JsonResponse
     */
    public function hello()
    {
        return new JsonResponse([
            'message' => 'Hello World',
        ]);
    }

}