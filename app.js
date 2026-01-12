import fs from "fs"
import { sayHello } from "learn-npm/write"

const createFile = fs.writeFileSync("data.log", sayHello("wilson", "john cena"))