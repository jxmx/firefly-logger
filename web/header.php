<!doctype html>
<html lang="en" data-pw-product="firefly">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title><?php print($ff_page_title); ?> | Firefly Field Day Logger</title>
	<!-- theme.js must run before the stylesheets to avoid a flash of the wrong theme -->
	<script src="js/theme.js"></script>
	<link href="css/bootstrap.min.css" rel="stylesheet">
	<link href="css/pw-tokens.css" rel="stylesheet">
	<link href="css/pw-fonts.css" rel="stylesheet">
	<link href="css/pw-bootstrap.css" rel="stylesheet">
	<link href="css/bootstrap-icons-1.13.1/bootstrap-icons.min.css" rel="stylesheet">
	<?php
		if(isset($ff_additional_css)){
			print($ff_additional_css);
		}
	?>
	<link href="css/local.css" rel="stylesheet">
	<link rel="icon" type="image/svg+xml" href="img/firefly-icon.svg">
	<script src="js/header.js"></script>
</head>
<body>
<div class="ff-page-wrapper">
<header class="ff-header">
	<div class="container-fluid ff-header-inner">
		<!-- brand -->
		<a href="index.php" class="ff-brand" aria-label="Firefly Logger home">
			<img src="img/firefly-flat-light.svg" class="ff-brand-mark ff-only-light" alt="" width="40" height="40">
			<img src="img/firefly-flat-dark.svg" class="ff-brand-mark ff-only-dark" alt="" width="40" height="40">
			<span class="ff-wordmark"><span class="ff-wordmark-product">FIREFLY</span> LOGGER</span>
		</a>

		<!-- center content: page title or station info -->
		<div class="ff-header-center">
			<?php print($ff_header_content); ?>
		</div>

		<!-- menus -->
		<ul class="nav ff-header-nav">
			<li class="nav-item dropdown">
				<a class="nav-link dropdown-toggle ff-icon-btn" data-bs-toggle="dropdown" href="#"
					role="button" aria-expanded="false" aria-label="Appearance" title="Appearance">
					<i class="bi bi-circle-half" aria-hidden="true"></i>
				</a>
				<ul class="dropdown-menu dropdown-menu-end">
					<li><button type="button" class="dropdown-item" data-theme-choice="light">
						<i class="bi bi-sun" aria-hidden="true"></i> Light</button>
					</li>
					<li><button type="button" class="dropdown-item" data-theme-choice="dark">
						<i class="bi bi-moon-stars" aria-hidden="true"></i> Dark</button>
					</li>
					<li><button type="button" class="dropdown-item" data-theme-choice="auto">
						<i class="bi bi-display" aria-hidden="true"></i> System</button>
					</li>
				</ul>
			</li>
			<li class="nav-item dropdown">
				<a class="nav-link dropdown-toggle ff-icon-btn" data-bs-toggle="dropdown" href="#"
					role="button" aria-expanded="false" aria-label="Menu" title="Menu">
					<i class="bi bi-list" aria-hidden="true"></i>
				</a>
				<ul class="dropdown-menu dropdown-menu-end">
					<li><h6 class="dropdown-header">Operate</h6></li>
					<li><a class="dropdown-item" href="index.php"><i class="bi bi-pencil" aria-hidden="true"></i> Logger</a></li>
					<li><a class="dropdown-item" href="handkey.php"><i class="bi bi-keyboard" aria-hidden="true"></i> Handkey Interface</a></li>
					<li><a class="dropdown-item" href="board.php"><i class="bi bi-trophy" aria-hidden="true"></i> Scoreboard</a></li>
					<li><a class="dropdown-item" href="map.php"><i class="bi bi-map" aria-hidden="true"></i> Map</a></li>
					<li><a class="dropdown-item" href="map-contents.html"><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i> Map (Fullscreen)</a></li>
					<li><a class="dropdown-item" href="allqsos.php"><i class="bi bi-table" aria-hidden="true"></i> All QSOs</a></li>
					<li><hr class="dropdown-divider"></li>
					<li><h6 class="dropdown-header">Export</h6></li>
					<li><a class="dropdown-item" href="cabrillo.php">Cabrillo</a></li>
					<li><a class="dropdown-item" href="adif.php">ADIF</a></li>
					<li><a class="dropdown-item" href="qsummary.php">Summary</a></li>
					<li><a class="dropdown-item" href="csv.php">CSV</a></li>
					<li><hr class="dropdown-divider"></li>
					<li><a class="dropdown-item" href="configmgr.php"><i class="bi bi-gear" aria-hidden="true"></i> Config Mgr</a></li>
				</ul>
			</li>
		</ul>
	</div>
</header>
