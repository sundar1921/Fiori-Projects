sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zsvpo',
            componentId: 'ZI_PO_OVERDUE_ITEMObjectPage',
            contextPath: '/ZI_PO_OVERDUE_ITEM'
        },
        CustomPageDefinitions
    );
});