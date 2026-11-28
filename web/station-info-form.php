<?php
// This is embedded in index.php and handkey.php instead
// of the centered page title

$ff_station_info_form = <<<EOT
	<form id="stationset" name="stationset" class="ff-stationset" aria-label="Station info">
		<div class="ff-stationset-field">
			<label for="callsign" class="ff-stationset-label">Station</label>
			<input type="text" id="callsign" name="callsign" size="8" class="form-control form-control-sm ff-mono" autocomplete="off" spellcheck="false" readonly>
		</div>
		<div class="ff-stationset-field" id="set-operator">
			<label for="operator" class="ff-stationset-label">Operator</label>
			<input type="text" id="operator" name="operator" size="8" class="form-control form-control-sm ff-mono" autocomplete="off" spellcheck="false" onkeyup="this.value = this.value.toUpperCase();" >
		</div>
		<div class="ff-stationset-field">
			<label for="band" class="ff-stationset-label">Band</label>
			<select id="band" name="band" class="form-select form-select-sm">
				<option value="">Band...</option>
			</select>
		</div>
		<div class="ff-stationset-field">
			<label for="mode" class="ff-stationset-label">Mode</label>
			<select id="mode" name="mode" class="form-select form-select-sm">
				<option value="">Mode...</option>
			</select>
		</div>
		<div class="ff-stationset-field ff-stationset-action">
			<button type="submit" class="btn btn-primary btn-sm">Set</button>
		</div>
	</form>
	EOT;
