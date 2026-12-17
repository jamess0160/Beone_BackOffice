import { Database } from "bti_framework/utils/Database";

class SubscriptionsConnections {

    public async getAllActive() {
        let { data } = await axios.get<Subscriptions[]>("/Biblioteca/Subscriptions/all/active")
        return data
    }
}

export const Biblioteca_Subscriptions_Connections = new SubscriptionsConnections()

interface Subscriptions extends Database.Subscriptions {
    Users: Database.Users
}