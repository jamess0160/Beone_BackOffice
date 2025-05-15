import { Database } from "bti_framework/utils/Database"

class PlantsConnections {
    
    public async getAllActive() {
        let { data } = await axios.get<Database.Plants[]>("/Base/Plants/all/active")
        return data
    }
}

export const Base_PlantsConnections = new PlantsConnections()