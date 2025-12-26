sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
	'use strict';

	return ControllerExtension.extend('patient.ext.controller.HandlerObj', {
		override: {

			onInit: function () {
				var oModel = this.base.getExtensionAPI().getModel();
			},
			routing: {
				onAfterBinding: async function (oContext) {
					// debugger;
					// const oBindingContext = this.base.getExtensionAPI().getBindingContext();

					// if (!oBindingContext) {
					// 	console.error("Binding context not ready!");
					// 	return;
					// }
					// const status1 = await oContext.requestObject();
					// // const status2 = await oContext.requestObject("patienttovisit");
					// const visitData = await oBindingContext.requestObject({
					// 	expand: {
					// 		patienttovisit: {}
					// 	}
					// });
					// console.log("Visit Data:", visitData);  // <-- NOW works, NOT undefined

					// const statusControl = sap.ui.getCore().byId(
					// 	"patient::patientObjectPage--fe::table::patienttovisit::LineItem::visit1::C::patientStatus-innerColumn"
					// );

					// if (!statusControl) {
					// 	console.error("Status control not found!");
					// 	return;
					// }

					// const status = statusControl.getText();
					// console.log("Status:", status, oContext.getObject());

					// if (status === "pending") {
					// 	const oEditButton = sap.ui.getCore().byId(
					// 		"patient::patientObjectPage--fe::StandardAction::Edit"
					// 	);

					// 	if (oEditButton) {
					// 		oEditButton.setEnabled(false);
					// 	}
					// }




					debugger;
					// Wait for FE to finish creating controls

					// 1. Get the table
					debugger;
					const oTable = sap.ui.getCore().byId(
						"patient::patientObjectPage--fe::table::patienttovisit::LineItem::visit1-innerTable"
					);
					if (!oTable) {
						console.error("Child table not found yet!");
						return;
					}
					// 2. Get binding for rows
					const oBinding = oTable.getBinding("items");
					// if (!oBinding) {
					// 	console.error("Child table binding not ready!");
					// 	return;
					// }
					// 3. Get loaded data
					oBinding.attachEventOnce("dataReceived", async () => {
						debugger;
						const aRows = oBinding.getCurrentContexts().map(c => c.getObject());
					})
					const aRows = oBinding.getCurrentContexts().map(c => c.getObject());
					console.log("Child table rows:", aRows);
					// ---- Now you can check status of rows ----
					const hasUnverified = aRows.some(r => r.patientStatus === "pending");
					if (hasUnverified) {
						const oEditButton = sap.ui.getCore().byId(
							"patient::patientObjectPage--fe::StandardAction::Edit"
						);
						if (oEditButton) oEditButton.setEnabled(false);
					}

					// small delay to ensure table is rendered
				}
			}

		}
	})
})

