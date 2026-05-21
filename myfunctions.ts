function addTwo(num: number):number{
    return num + 2
}

function getUpper(val: string){
    return val.toUpperCase()
}

function signUpUseer(name: string, email: string, isPaid: boolean){}

var loginUser = function(name:string, email:string, isPaid: boolean){
    if (isPaid === void 0) { isPaid = false; }
}

let myValue = addTwo(5)
getUpper("happy")

signUpUseer("Milly", "millicentauma2516@gmail.com",false)
loginUser("Milly", "millicentauma2516@gmail.com", false)


// function getValue(myVal: number): boolean | string {
//     if (myVal > 5) {
//         return true
//     } return "200 OK"

// }

const getHello = (s: string): string => {
    return ""
}

const heros = ["thor", "spiderman", "ironman"]
heros.map(function (hero): string { //map loops through the array and returns a new array with the results of calling a provided function on every element in the calling array.
    return `hero is ${hero}`
})


function consoleError(errmsg: string): void{
    console.log(errmsg);
}

//handle errors
function handleError(errmsg: string): never{
    throw new Error(errmsg)
}   
export {}