import { APIError } from "../Logs"
import crypto from "crypto"

class CriptManager {

    private decryptConfigs = {
        key: `key`,
        passphrase: "bti2013",
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256",
    }


    getEnv(environmentKey: string, isCrypt: boolean = true){

        let environment = process.env[environmentKey]

        if(!environment){
            throw new APIError({msg:`A variável de ambiente '${environmentKey}' não foi encontrada`, status:404, data:{environment}})
        }

        if(!isCrypt){
            return environment
        }

        return this.decryptValue(environment)
    }


    private decryptValue(value: string) {
        try{
            const decryptedBuffer = crypto.privateDecrypt(
                {
                    ... this.decryptConfigs
                },
                new Uint8Array(Buffer.from(value, 'base64'))
            )
        
            return decryptedBuffer.toString('utf-8')
        } catch(error){
            throw new APIError({msg:"Erro ao tentar descriptografar valores", status:406, data: {error, configs: this.decryptConfigs, value}})
        }

    }

}

export const criptManager = new CriptManager()