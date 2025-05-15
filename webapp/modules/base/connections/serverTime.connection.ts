class serverTime {
    
    public async get() {
        let { data } = await axios.get<number>("/Base/ServerTime")
        return data
    }
}

export const Base_serverTime = new serverTime()