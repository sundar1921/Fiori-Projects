sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zsvpo',
            componentId: 'ZI_PO_OVERDUE_ITEMList',
            contextPath: '/ZI_PO_OVERDUE_ITEM'
        },
        CustomPageDefinitions
    );
});