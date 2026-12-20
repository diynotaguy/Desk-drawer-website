// 1. grab the glass from the page
const magnified_size = 80;
const unmagnified_size = 25;
let bg_size = unmagnified_size

const travel = 5;

const glass = document.querySelector(".magnifying-glass")
const desk = document.querySelector(".desk");

const glass_x_limit = desk.clientWidth - glass.offsetWidth;
const glass_y_limit = desk.clientHeight - glass.offsetHeight;
//clientWidth excludes border, offsetWidth includes border

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;


const objects = document.querySelectorAll(".object");

let obj_coords = [];
for (const object of objects) {
    object.style.backgroundSize = bg_size + "px"

    let x_offset = (glass.offsetWidth - object.offsetWidth)/2
    let y_offset = (glass.offsetHeight - object.offsetHeight)/2
    
    let x = object.offsetLeft - x_offset;
    let y = object.offsetTop - y_offset;
    obj_coords.push([x, y]);
}


// const controller = {
//     "ArrowUp" : {pressed: false, func: move_up},
//     "ArrowDown" : {pressed: false, func: move_down}
// }






// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key.includes("Up")) y -= travel;
    if (event.key.includes("Down")) y += travel;
    if (event.key.includes("Left")) x -= travel;
    if (event.key.includes("Right")) x += travel;

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > glass_x_limit) x = glass_x_limit;
    if (y < 0) y = 0;
    if (y > glass_y_limit) y = glass_y_limit;

    // d. move: put the glass ats the new position
    glass.style.top = y + "px";
    glass.style.left = x + "px";

    for (let index = 0; index < objects.length; index++) {
        let x_offset = Math.abs(x - obj_coords[index][0])
        let y_offset = Math.abs(y - obj_coords[index][1])
        let resultant_offset = Math.sqrt(x_offset**2 + y_offset ** 2);

        if (x_offset < glass.clientWidth/2 && y_offset < glass.clientHeight/2) {
            bg_size = (magnified_size - resultant_offset * (magnified_size-unmagnified_size)/(glass.clientWidth/2));
            bg_size = Math.round(bg_size)
        }
        else {
            bg_size = unmagnified_size
        }

        objects[index].style.backgroundSize = bg_size + "px";
        
    }

};