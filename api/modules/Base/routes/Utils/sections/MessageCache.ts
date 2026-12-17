import { CacheConsummer } from "../../Cache/sections/CacheEngine";

export class MessageCache implements CacheConsummer {

    public static readonly cacheKey = "Messages"

    restoreCacheData() { }
}