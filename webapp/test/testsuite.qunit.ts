export default {
	name: "Unit test suite for the UI5 Application: mrg.dummy",
	defaults: {
		page: "ui5://test-resources/mrg/dummy/Test.qunit.html?testsuite={suite}&test={name}",
		qunit: {
			version: 2
		},
		ui5: {
			theme: "sap_horizon"
		},
		loader: {
			paths: {
				"mrg/dummy": "../"
			}
		}
	},
	tests: {
		"unit/unitTests": {
			title: "Unit tests for the UI5 Application: mrg.dummy"
		},
		"integration/opaTests": {
			title: "Integration tests for the UI5 Application: mrg.dummy"
		}
	}
};
