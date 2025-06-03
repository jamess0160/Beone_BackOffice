import { Database } from "bti_framework/utils/Database";

class UtilsConnections {

    public sendResultMessage(Result: string) {
        return axios.post(`/Base/Utils/Messages`, { Result })
    }
}

export const Base_Utils_Connections = new UtilsConnections()