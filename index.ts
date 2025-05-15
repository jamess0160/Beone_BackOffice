import { server } from "./Utils/server"
import { Logs } from "./Utils/Logs"
import { baseSocket } from "./modules/_Base/socket"
import { Utils } from "./Utils/Utils"

Utils.configEnv()

const port = process.env.PORT || 4000
const socketPort = process.env.SOCKETPORT || 4001

server.app.listen(port, async () => {
    Logs.insertLog({ msg: "Api iniciada" })

    console.log(new Date().toLocaleString('pt-br'))
    console.log(`Aplicação rodando em: http://localhost:${port}`)
    console.log(`Socket rodando em: http://localhost:${socketPort}`)

    await Utils.sleep(3000)

    baseSocket.emmitReload()
})