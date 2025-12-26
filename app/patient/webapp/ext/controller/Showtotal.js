sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    'use strict';

    return {
        Showtotal: async function (oContext, aSelectedContexts) {
            debugger
            var obj = sap.ui.core.Element.getElementById(
                "patient::patientObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::PatientId::Field-display");

            const id = obj.getBindingContext().getObject("patientId");
            console.log(obj)
            let oModel = sap.ui.getCore().byId("patient::patientObjectPage--fe::ObjectPage").getModel();

            // let oModel = oElement.getModel();

            let oFunc = oModel.bindContext(`/totalCost(...)`);
            oFunc.setParameter("patientIdId", id);
            await oFunc.execute();
            const result = oFunc.getBoundContext().getObject();
            const totalCost = result.totalCost;
            console.log("totalCost")
            MessageToast.show("total cost is:" + totalCost);
        }
    };
});


