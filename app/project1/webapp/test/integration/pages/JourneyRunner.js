sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/patientList",
	"project1/test/integration/pages/patientObjectPage",
	"project1/test/integration/pages/visitObjectPage"
], function (JourneyRunner, patientList, patientObjectPage, visitObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onThepatientList: patientList,
			onThepatientObjectPage: patientObjectPage,
			onThevisitObjectPage: visitObjectPage
        },
        async: true
    });

    return runner;
});

