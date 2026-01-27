import BaseController from "bti_framework/utils/base/BaseController";
import { BaseSection } from "bti_framework/utils/base/BaseSection";

export class GetUserPermission extends BaseSection<BaseController> {
    public async run(key: string) {
        let user = await this.instance.getUserData()

        let allowedKeys = new Set(user.permissions.map((item) => item.Key))

        return allowedKeys.has(key)
    }
}