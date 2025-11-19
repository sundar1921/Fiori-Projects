sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zsvpo/test/integration/pages/ZI_PO_OVERDUE_ITEMList",
	"zsvpo/test/integration/pages/ZI_PO_OVERDUE_ITEMObjectPage"
], function (JourneyRunner, ZI_PO_OVERDUE_ITEMList, ZI_PO_OVERDUE_ITEMObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zsvpo') + '/test/flp.html#app-preview',
        pages: {
			onTheZI_PO_OVERDUE_ITEMList: ZI_PO_OVERDUE_ITEMList,
			onTheZI_PO_OVERDUE_ITEMObjectPage: ZI_PO_OVERDUE_ITEMObjectPage
        },
        async: true
    });

    return runner;
});

