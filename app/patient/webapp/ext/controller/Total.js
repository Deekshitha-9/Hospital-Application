sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
         Total: function () {
            // debugger
            const order = sap.ui.core.Element.getElementById("patient::patientObjectPage--fe::table::patienttovisit::LineItem::visit-innerTable").getItems();
            let sum = 0;

            for (let o of order) {
                let obj = o.getBindingContext().getObject();
                sum += Number(obj.totalCost);
            }
            MessageToast.show("sum "+sum);
        }
    };
});
