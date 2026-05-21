let greetings: string = "Hello Milly";

console.log(greetings);

//number

let userId: number = 334455;

//boolean

let isLoggedIn: boolean = false;

//type inference
    
let greetings2 = "Hello Milly"; // TypeScript infers that greetings2 is of type string

// any

let hero: string;

function getHero(){
    return "Superman";
}

hero = getHero()
export {};