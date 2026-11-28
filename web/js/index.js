
/**
* Configuration
*/


// top level configuration variables
// prefix for where the API is located on the webserver
var APIPrefix = "api";

// Is the session cookie there?
var stationcookieexists = false;

// is the station info set
var stationInfoSet = false;

//
const logclockMode = document.querySelector("main").dataset.logclockMode;

// statuses and counters
var qsinceload = 0;



// master configuration for the application itself
let config = {
	"general": [
		{"stationCall" : "" },
		{ "fdType": ""},
		{ "multiOp": ""}
	],
	"bands": null,
	"modes": null,
	"sections": {
		"sections": [ "XX" ]
	}
};

// load configuration from JSON files
async function getConfig(configType){
	var url = `${APIPrefix}/config_${configType}.json`;
	let response = await fetch(url, { cache : "no-store" } );
	if(response.ok){
		let a = await response.json();
		switch(configType){
			case "general":
				config.general = a;
				setGeneralConfig();
				break;
			case "bands":
				config.bands = a;
				refreshBandList(config.bands.band);
				setStationDataFromCookie();
				break;
			case "modes":
				config.modes = a;
				refreshModeList(config.modes.modes);
				setStationDataFromCookie();
				break;
			case "sections":
				config.sections = a;
				break;
		}
		return true;
	}

	console.log(`getConfig() error status ${response.status} ${response.statusText}`);
	return false;
}

//
// apply general configuration - used inside getConfig() only because it's async
//
function setGeneralConfig() {
    const { stationCall, multiOp } = config.general;

    // Set station callsign
    $("#callsign").val(stationCall);

    // Handle operator field for single‑op mode
    if (multiOp === "false") {
        $("#operator")
            .prop("readOnly", true)
            .val(stationCall);
    }
}

//
// On the load
//

// in-page timers
const timers = [];
function stopTimers() {
    for (const id of timers) {
        clearInterval(id);
        clearTimeout(id);
    }
    timers.length = 0;
	logdisplay_stopTimers();
}


window.addEventListener("load", async function(){
	await getConfig("general");
	await getConfig("bands");
	await getConfig("modes");
	await getConfig("sections");
	setGeneralConfig();
	updateLogTime();
	initSectionSelect();
	timers.push(setInterval(testCookieExists,1000));
	timers.push(setInterval(pingServer,15000));

	if(logclockMode === "auto") {
		timers.push(setInterval(updateLogTime,1000));
	}
});

//
// QKey
//
function qkeyCalculate(qsocall, opband, opmode){
	let a = qsocall.toUpperCase();
	let b = opband.toUpperCase();
	let c = opmode.toUpperCase();
	return(a+b+c);
}

//
// Logging clock for QSOs
//
function updateLogTime() {
	let now = new Date().toISOString().slice(0, 19).replace('T', ' ');
	document.getElementById("logclock").value = now;
}

//
// Typehead for Section
//
function initSectionSelect() {
	const sections = config.sections.sections; // your uppercase array
	const input = document.getElementById('section');
	const hint  = document.getElementById('section-hint');

	input.addEventListener('input', function () {
		const q = input.value.toUpperCase();

		if (!q) {
			hint.textContent = '';
			return;
		}

		const match = sections.find(s => s.startsWith(q));

		hint.textContent = match || '';
	});

	input.addEventListener('blur', function () {
	    hint.textContent = '';
	});
}

//
// Store contact in log functions
//

// intercept enter and escape for log entry/clearing
// Only handle Enter/Escape inside the #log form
$("#log").on("keydown", function (k) {
    if (k.key === "Escape") {
        k.preventDefault();
        logReset();
    }
});

/**
 *
 * This is the block for JQuery Validate to test the inputs
 *
 */

// Add a custom rule called "callsign"
const callsignRegex = /^(?:[A-Z]{1,2}|[0-9][A-Z])\d{1,2}[A-Z]{1,4}$/i;

// Validation function for the callsign
$(function () {
    $.validator.addMethod("callsign", function(value, element) {
        return this.optional(element) || callsignRegex.test(value);
    });
});

// Validation function for the operator class
$(function (){
    $.validator.addMethod("opclass", function(value, element) {
        if( config.general.fdType == "WFD"){
            re = /^[0-9]{1,2}[himoHIOM]$/;
        } else {
            re = /^[0-9]{1,2}[a-fA-F]$/;
        }
        return this.optional(element) || re.test(value);
    });
});

// Validation function for the section
$(function (){
    $.validator.addMethod("section", function(value, element) {
        let retval = false;
        if(config.sections.sections.includes(value.toUpperCase())){
            retval = true;
        }
        return this.optional(element) || retval;
    });
});

// Validation
$(function (){
	$.validator.addMethod("logclock", function (value, element) {
		if (this.optional(element)) return true;

		// If time is missing seconds, append :00
		// Matches YYYY-MM-DD HH:MM
		const noSeconds = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;

		if (noSeconds.test(value)) {
			value = value + ":00";
			$(element).val(value);   // update the field so the form uses the normalized value
		}

		// Now validate full format YYYY-MM-DD HH:MM:SS
		const full = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
		if (!full.test(value)) return false;

		// Deep validation using Date()
		const [datePart, timePart] = value.split(" ");
		const [year, month, day] = datePart.split("-").map(Number);
		const [hour, minute, second] = timePart.split(":").map(Number);

		const dt = new Date(year, month - 1, day, hour, minute, second);

		return (
			dt.getFullYear() === year &&
			dt.getMonth() === month - 1 &&
			dt.getDate() === day &&
			dt.getHours() === hour &&
			dt.getMinutes() === minute &&
			dt.getSeconds() === second
		);
	}, "Invalid date/time format (YYYY-MM-DD HH:MM or YYYY-MM-DD HH:MM:SS)");
});

// Actual validation of the forms
$(document).ready(function () {
	$("#log").validate({
		//debug: true,
		rules: {
			call: {
				required: true,
				callsign: true,
				remote: {
					url: `${APIPrefix}/checkdupe.php`,
					type: "GET",
					data: {
						qkey: function () {
							return qkeyCalculate(
								$("#call").val(),
								$("#band").val(),
								$("#mode").val()
							);
						}
					}
				}
			},
            "opclass": {
                required: true,
                opclass: true
            },
            "section": {
                required: true,
                section: true
            },
			logclock: {
				required: true,
				logclock: true
			}
        },
		messages: {
        	call: {
				required: "Callsign is required",
				callsign: "Enter a valid callsign",
				remote: "Duplicate QSO in log"
        	},
			opclass: {
				required: "Class is required",
				opclass: "Invalid Class"
			},
			section: {
				required: "Section is required",
				section: "Invalid Section"
			},
			logclock: {
				required: "Timestamp is required",
				logclock: "Use YYYY-MM-DD HH:MM[:SS]"
			}
    	},
        highlight: function (element) {
            $(element).addClass("is-invalid").removeClass("is-valid");
        },
        unhighlight: function (element) {
            $(element).addClass("is-valid").removeClass("is-invalid");
        },
        errorPlacement: function (error, element) {
            error.addClass("invalid-feedback");
            error.insertAfter(element);
        },
        submitHandler: function(form) {
			// form is valid → run your existing logic
			logSubmit();
        }
    });

	$("#stationset").validate({
		//debug: true,
		rules: {
			"callsign": {
				required: true,
				callsign: true,
			},
			"operator": {
				required: true,
				callsign: true
			},
            "band": {
                required: true,
            },
            "mode": {
                required: true,
            }
        },
		errorPlacement: function () {},
		messages: {
			callsign: "",
			operator: "",
			band: "",
			mode: ""
		},
        highlight: function (element) {
            $(element).addClass("is-invalid").removeClass("is-valid");
        },
        unhighlight: function (element) {
            $(element).addClass("is-valid").removeClass("is-invalid");
        },
        submitHandler: function(form) {
           saveStationData();
		   stationInfoSet = true;
        }
    });
});

// submit the log from above
function logSubmit() {
	if(!stationInfoSet){
		alertStatusMsg("Station information not set");
		return false;
	}

	// Initialize the form
	var lform = document.getElementById("log");
	lform.method = "POST";
	lform.action = "#";


	["callsign","operator","band","mode"].forEach(id =>
    	$("#op" + id).val($("#" + id).val())
	);

	const qsocall = $("#call").val();
	$("#qkey").val(qkeyCalculate(qsocall, $("#band").val(), $("#mode").val()));
	const qkey = $("#qkey").val();

	var fd = new FormData(lform);
	var fj = Object.fromEntries(fd.entries());

	$.ajax({
		type:	"post",
		url:	`${APIPrefix}/storeqso.php`,
		cache: false,
		data:	fj,
		success: function(msg) {
			if(msg.ok){
				disp_message = `Stored QSO for ${qsocall}!`;
				decayingGoodStatusMsg(disp_message, 5);
				qsinceload++;
			} else {
				disp_message = `Failed to store QSO for ${qsocall}! (${msg.error})`;
				alertStatusMsg(disp_message);
			}
			// See if we should reload since the DOM structure sometimes gets wonky after long use
			if( parseInt(qsinceload) > 25){
				setTimeout(window.location.reload(), 1000);
			}
			logReset();
		},
		error: function(xhr, status, error) {
			let msg = "";
			if( xhr.status === 0){
				msg = "Network error. Cannot connect to server? Offline?";
			} else {
				msg = `AJAX error: ${status}, ${error}`;
			}
			$("#modal-ajax-error").text(msg);
			const modal = new bootstrap.Modal(document.getElementById("errorModal"));
			modal.show();
			stopTimers();
		}
	});
	return true;
};

// reset the log form
function logReset() {
    var form = $("#log");
    form[0].reset();
    form.validate().resetForm();
    form.find("input").removeClass("is-valid is-invalid");
    setTimeout(() => $("#call").focus(), 0);
}


//
// Manage QSOs
//
function editQSO(qkey){
	window.open("editqso.php?qkey=" + qkey, "_blank");
}

function delQSO(qkey, qcall){
	if( confirm("Are you sure your want to delete QSO with " + qcall + "?\n(QSO ID# " + qkey + ")") ){
	    $.ajax({
	        type:   "GET",
	        url:    `${APIPrefix}/delqso.php?qkey=${qkey}`,
			cache: false,
	        success: function(output) {
				if(output.ok){
					decayingAlertStatusMsg(`Deleted QSO with ${qcall}`, 3);
					updateDisplayLog();
				} else {
					alertStatusMsg(`Error deleting QSO ${qcall}: ${output.error}`);
				}
	        },
			error: function(xhr, status, error) {
				let msg = "";
				if( xhr.status === 0){
					msg = "Network error. Cannot connect to server? Offline?";
				} else {
					msg = `AJAX error: ${status}, ${error}`;
				}
				$("#modal-ajax-error").text(msg);
				const modal = new bootstrap.Modal(document.getElementById("errorModal"));
				modal.show();
				stopTimers();
			}
	    });
	}
}

function pingServer(){
	$.ajax({
		type:   "GET",
		url:    `${APIPrefix}/ping.json`,
		cache: false,
		error: function(xhr, status, error) {
			let msg = "";
			if( xhr.status === 0){
				msg = "Ping lost to server. Network error. Offline?";
			} else {
				msg = `AJAX error: ${status}, ${error}`;
			}
			$("#modal-ajax-error").text(msg);
			const modal = new bootstrap.Modal(document.getElementById("errorModal"));
			modal.show();
			stopTimers();
		}
	});

}

/**
 *
 * All of the Station Setup information
 */

// Band Configuration Dropdown
function refreshBandList(blist){
    var r = "<option value=\"\">Band...</option>";
    blist.forEach(
        function(v) {
            r += `<option value="${v}">${v}</option>`;
        }
    )
    document.getElementById("band").innerHTML = r;
}

// Mode Configuration Dropdown
function refreshModeList(mlist){
    var r = "<option value=\"\">Mode...</option>";
    for( let m of mlist){
        r += `<option value="${m['key']}">${m['value']}</option>`;
    }
    document.getElementById("mode").innerHTML = r;
}

// Read the data from the cookie and set it on page load
// Generic set method
function setCookie(cname, cvalue, exdays) {
	var d = new Date();
	d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000 ));
	var expires = "expires=" + d.toUTCString();
	document.cookie = cname + "=" + cvalue + ";" + expires + "; SameSite=Lax;";
};

// Generic get method
function getCookie(cname) {
  var name = cname + "=";
  var ca = decodeURIComponent(document.cookie).split(';');
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i].trim();
    if (c.indexOf(name) === 0) {
      return c.substring(name.length);
    }
  }
  return null;
}

function testCookieExists(cname) {
  return getCookie(cname) !== null;
}


// Set Station from Form
function saveStationData() {
	setCookie("operator", document.getElementById("operator").value, 30);
	setCookie("band", document.getElementById("band").value, 30);
	setCookie("mode", document.getElementById("mode").value, 30);
	stationcookieexists = true;
    setTimeout(() =>
		$("#stationset").find(".form-control, .form-select").removeClass("is-valid is-invalid")
		, 3000);
};

// Set Station from Cookie on Load
// Set Station from Cookie on Load
function setStationDataFromCookie() {
    var re = /^[a-zA-Z0-9\/]{2,9}[a-zA-Z]$/;
    var operatorSet = false;
    var bandSet = false;
    var modeSet = false;

    var operator = getCookie("operator");
    if (operator && re.test(operator)) {
        document.getElementById("operator").value = operator;
        operatorSet = true;
    }

    var band = getCookie("band");
    if (band && band !== "X") {
        document.getElementById("band").value = band;
        bandSet = true;
    }

    var mode = getCookie("mode");
    if (mode && mode !== "X") {
        document.getElementById("mode").value = mode;
        modeSet = true;
    }

    stationInfoSet = operatorSet && bandSet && modeSet;
}

// Test for the cookie
function testCookieExists(){
	if( stationcookieexists ){
		if(	getCookie("operator") === "" ||	getCookie("band") === "" ||	getCookie("mode") === "" ){
			alert("SYSTEM ERROR: Configuration Cookie Vanished!\nAre you using https:// ?\nStop logging and talk to the person who runs this logging instance!");
			stationcookieexists = false;
		}
	}
}
