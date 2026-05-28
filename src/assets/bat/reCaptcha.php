<?php
// Initiate the autoloader.
require_once 'ReCaptcha/autoload.php';

// Claves: copia reCaptcha.local.example.php → reCaptcha.local.php (no subir a Git)
$siteKey = '';
$secret = '';

$localConfig = __DIR__.'/reCaptcha.local.php';
if (is_readable($localConfig)) {
    require $localConfig;
}

if ($siteKey === '' && getenv('RECAPTCHA_SITE_KEY')) {
    $siteKey = getenv('RECAPTCHA_SITE_KEY');
}
if ($secret === '' && getenv('RECAPTCHA_SECRET_KEY')) {
    $secret = getenv('RECAPTCHA_SECRET_KEY');
}

// reCAPTCHA supported 40+ languages listed here: https://developers.google.com/recaptcha/docs/language
$lang = 'en';

// If No key
if ($siteKey === '' || $secret === ''):
  die('CPT001');
elseif (isset($_POST['g-recaptcha-response'])):

  // Create an instance of the service using your secret
  $recaptcha = new \ReCaptcha\ReCaptcha($secret);

  // Make the call to verify the response and also pass the user's IP address
  $resp = $recaptcha->verify($_POST['g-recaptcha-response'], $_SERVER['REMOTE_ADDR']);

  if ($resp->isSuccess()):
    die('CPT000');
  else:
    die('CPT002');
  endif;

endif;
