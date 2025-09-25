sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/mbi/zlpproperty/test/integration/pages/PropertyList",
	"com/mbi/zlpproperty/test/integration/pages/PropertyObjectPage"
], function (JourneyRunner, PropertyList, PropertyObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/mbi/zlpproperty') + '/test/flp.html#app-preview',
        pages: {
			onThePropertyList: PropertyList,
			onThePropertyObjectPage: PropertyObjectPage
        },
        async: true
    });

    return runner;
});

