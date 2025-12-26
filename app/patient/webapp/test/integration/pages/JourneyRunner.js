sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"patient/test/integration/pages/patientList",
	"patient/test/integration/pages/patientObjectPage",
	"patient/test/integration/pages/visitObjectPage"
], function (JourneyRunner, patientList, patientObjectPage, visitObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('patient') + '/test/flp.html#app-preview',
        pages: {
			onThepatientList: patientList,
			onThepatientObjectPage: patientObjectPage,
			onThevisitObjectPage: visitObjectPage
        },
        async: true
    });

    return runner;
});

