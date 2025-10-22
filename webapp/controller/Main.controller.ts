import MessageBox from "sap/m/MessageBox";
import BaseController from "./BaseController";
import Event from "sap/ui/base/Event";
import List from "sap/m/List";
import ListBinding from "sap/ui/model/ListBinding";
import Select from "sap/m/Select";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import JSONModel from "sap/ui/model/json/JSONModel";
import ViewSettingsDialog from "sap/m/ViewSettingsDialog";
import Fragment from "sap/ui/core/Fragment";
import ViewSettingsItem from "sap/m/ViewSettingsItem";
import Sorter from "sap/ui/model/Sorter";

/**
 * @namespace mrg.dummy.controller
 */
export default class Main extends BaseController {

	private oSkillSelectModel: JSONModel;
	private viewSettingsDialog: ViewSettingsDialog;

	onInit(): void | undefined {
		this.oSkillSelectModel = new JSONModel({
			selectedSkillLevel: "",
			skillLevels: [{ "key": 1 }, { "key": 2 }, { "key": 3 }]
		});
		this.getView()?.setModel(this.oSkillSelectModel, "filter");
	}

	private onSearch(oEvent: Event) {
		let oList = this.getView()?.byId("detail_list") as List;
		const oListBinding = oList.getBinding("items") as ListBinding;
		const sSelectedKey = this.oSkillSelectModel.getProperty("/selectedSkillLevel");
		const aFilters: Array<Filter> = [];
		if (sSelectedKey) {
			aFilters.push(new Filter("skillLevel", FilterOperator.EQ, sSelectedKey));
		}
		oListBinding.filter(aFilters);
	}

	private onClear(oEvent: Event) {
		const oList = this.getView()?.byId("detail_list") as List;
		const oListBinding = oList.getBinding("items") as ListBinding;
		this.oSkillSelectModel.setProperty("/selectedSkillLevel", "");
		oListBinding.filter([]);
	}

	private openViewSettingsDialog(oEvent: Event) {
		if (!this.viewSettingsDialog) {
			Fragment.load({
				id: this.getView()?.getId(),
				name: "mrg.dummy.view.fragment.ViewSettingsDialog",
				controller: this
			}).then(
				(oDialog: any) => {
					this.getView()?.addDependent(oDialog);
					this.viewSettingsDialog = oDialog;
					this.viewSettingsDialog.open();
				}
			);
		} else {
			this.viewSettingsDialog.open();
		}
	}

	private onConfirm(oEvent: Event) {
		const oList = this.getView()?.byId("detail_list") as List;
		const oListBinding = oList.getBinding("items") as ListBinding;
		const bSortDescending = (oEvent.getParameters() as any).sortDescending;
		const sSortKey = ((oEvent.getParameters() as any).sortItem as ViewSettingsItem).getKey();
		const oSorter = new Sorter(sSortKey, bSortDescending);
		oListBinding.sort(oSorter);
	}
}


