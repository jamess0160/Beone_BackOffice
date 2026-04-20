import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import Event from "sap/ui/base/Event";
import { $ComboBoxSelectionChangeEventParameters } from "sap/m/ComboBox";
import DatePicker from "sap/m/DatePicker";
import moment from "moment";

export class OnDateRangeChange extends BaseSection<RelatorioEmprestimosController> {
    public run(event: Event<$ComboBoxSelectionChangeEventParameters>) {
        let item = event.getParameter("selectedItem")

        let format = item?.getKey()
        let bool = Boolean(format)

        this.instance.getById<DatePicker>("startDate").setEnabled(!bool)
        this.instance.getById<DatePicker>("endDate").setEnabled(!bool)

        if (bool) {
            this.updateForm(format)
        }
    }

    private updateForm(format: string) {

        let formatFunction = this.dateFormats[format]

        if (!formatFunction) {
            throw new RangeError(`O formato ${format} não foi reconhecido!`)
        }

        let { startDate, endDate } = formatFunction()

        this.instance.getModel("form").setProperty("/startDate", startDate)
        this.instance.getModel("form").setProperty("/endDate", endDate)
    }

    private readonly dateFormats: Record<string, () => { startDate: string, endDate: string }> = {
        today: () => {
            return {
                startDate: new Date().toLocaleDateString('pt-br'),
                endDate: new Date().toLocaleDateString('pt-br'),
            }
        },
        yesterday: () => {
            return {
                startDate: moment().subtract(1, 'days').toDate().toLocaleDateString('pt-br'),
                endDate: moment().subtract(1, 'days').toDate().toLocaleDateString('pt-br'),
            }
        },
        thisWeek: () => {
            return {
                startDate: moment().startOf("week").toDate().toLocaleDateString('pt-br'),
                endDate: moment().endOf("week").toDate().toLocaleDateString('pt-br'),
            }
        },
        pastWeek: () => {
            return {
                startDate: moment().subtract(1, "week").startOf("week").toDate().toLocaleDateString('pt-br'),
                endDate: moment().subtract(1, "week").endOf("week").toDate().toLocaleDateString('pt-br'),
            }
        },
        thisMonth: () => {
            return {
                startDate: moment().startOf("month").toDate().toLocaleDateString('pt-br'),
                endDate: moment().endOf("month").toDate().toLocaleDateString('pt-br'),
            }
        },
        pastMonth: () => {
            return {
                startDate: moment().subtract(1, 'month').startOf("month").toDate().toLocaleDateString('pt-br'),
                endDate: moment().subtract(1, 'month').endOf("month").toDate().toLocaleDateString('pt-br'),
            }
        },
    }
}