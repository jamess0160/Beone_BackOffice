export abstract class BaseSection<T> {
    protected instance: T

    constructor(instance: T) {
        this.instance = instance
    }

    public abstract run(...params: any[]): unknown
}