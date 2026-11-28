<?php

// This is the page title in <head>>. It's followed by "| Firefly"
$ff_page_title = "Scoreboard";

// This is centered content in the header
$ff_header_content = <<<EOT
	<h2>Scoreboard</h2>
	EOT;

$ff_additional_scripts = <<<EOT
	<script src="js/jquery.validate-1.22.0.min.js"></script>
	<script src="js/logdisplay.js"></script>
	<script src="js/board.js"></script>
EOT;


include("header.php");
?>
<main>
	<div class="container-md">
		<div class="ff-stats">
			<div class="ff-stat ff-stat-primary">
				<div class="ff-stat-label">Total QSOs</div>
				<div id="total" name="total" class="ff-stat-value">0</div>
			</div>
			<div class="ff-stat">
				<div class="ff-stat-label">Voice</div>
				<div id="phone" name="phone" class="ff-stat-value">0</div>
			</div>
			<div class="ff-stat">
				<div class="ff-stat-label">CW</div>
				<div id="cw" name="cw" class="ff-stat-value">0</div>
			</div>
			<div class="ff-stat">
				<div class="ff-stat-label">Digital/Data</div>
				<div id="data" name="data" class="ff-stat-value">0</div>
			</div>
			<div class="ff-stat ff-stat-primary">
				<div class="ff-stat-label">Total Pts</div>
				<div id="score" name="score" class="ff-stat-value">0</div>
			</div>
			<div class="ff-stat">
				<div class="ff-stat-label">Sections</div>
				<div id="sections" name="sections" class="ff-stat-value">0</div>
			</div>
			<div class="ff-stat">
				<div class="ff-stat-label">Distinct Calls</div>
				<div id="distinct" name="distinct" class="ff-stat-value">0</div>
			</div>
		</div>
	</div>
	<section class="container-md ff-panel p-0" aria-labelledby="last10-title">
		<h2 class="ff-panel-title" id="last10-title">Last 10 QSOs</h2>
		<div class="table-responsive">
			<table class="table table-hover ff-log-table">
				<thead>
					<tr>
						<th scope="col">Date/Time</th>
						<th scope="col">Call</th>
						<th scope="col">Class</th>
						<th scope="col">Section</th>
						<th scope="col">Band</th>
						<th scope="col">Mode</th>
						<th scope="col">Oper</th>
					</tr>
				</thead>
				<tbody id="logdisplay" name="logdisplay"></tbody>
			</table>
		</div>
	</section>
</main>

<div class="modal fade" id="errorModal"
	data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
	aria-labelledby="errorModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-xl modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title text-danger" id="errorModalLabel">Backend Data Service Error</h5>
      </div>
      <div class="modal-body">
        <p class="text-danger">An unexpected error occurred. Information is not updating. Check server and reload.</p>
		<div id="modal-ajax-error"></div>
		<div id="modal-xhr-error"></div>
      </div>
      <div class="modal-footer">
      </div>
    </div>
  </div>
</div>

<?php include("footer.php"); ?>