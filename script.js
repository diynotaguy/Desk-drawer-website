/*------------------------------------------------------------------------------------------------
                                    Defining constants & variables
------------------------------------------------------------------------------------------------*/

// defining these constants here makes them easier to change
const magnified_size = 110;
const unmagnified_size = 25;
const travel = 7; // no. of pixels glass travels per key press

// frequently referenced elements
const desk = document.querySelector(".desk");
const glass = document.querySelector(".magnifying-glass");
const handle = document.querySelector(".handle");
const objects = document.querySelectorAll(".object");

// precalculations that make movement boundaries code easier. clientWidth excludes border, offsetWidth includes border
const glass_x_limit = desk.clientWidth - glass.offsetWidth;
const glass_y_limit = desk.clientHeight - glass.offsetHeight;

// non-constant variables
let bg_size = unmagnified_size;
let drawer_open = false;
let pos = {
    x : 0,
    y : 0,
}

let obj_pos = [];
for (const object of objects) {
    object.style.backgroundSize = bg_size + "px"

    let x_offset = (glass.offsetWidth - object.offsetWidth)/2
    let y_offset = (glass.offsetHeight - object.offsetHeight)/2
    
    let x = object.offsetLeft - x_offset;
    let y = object.offsetTop - y_offset;
    obj_pos.push([x, y]);
}

// object for all input keys and their necessary info
const controller = {
    "ArrowUp" : {pressed: false, func: move_up},
    "ArrowDown" : {pressed: false, func: move_down},
    "ArrowLeft" : {pressed: false, func: move_left},
    "ArrowRight" : {pressed: false, func: move_right},

    "Enter" : {pressed: false, open: ""} // key for opening/closing drawers
}

/*------------------------------------------------------------------------------------------------
                                        Defining functions
------------------------------------------------------------------------------------------------*/

// Movement functions - 1 per movement key
function move_up(c) {
    c.y -= travel
    return c
}
function move_down(c) {
    c.y += travel
    return c
}
function move_left(c) {
    c.x -= travel
    return c
}
function move_right(c) {
    c.x += travel
    return c
}


// Decides whether to open or close the drawer whose object is within the glass.
function open_drawer() {
    if (controller.Enter.open === "" || (controller.Enter.pressed && drawer_open)) {
            for (object of objects){
                let drawer = document.querySelector("#" + object.id + "-drawer");
                drawer.classList.remove("open");
            }

            console.log("triggered 1")
            return false
        }   
    else if (controller.Enter.pressed) {
        let drawer = document.querySelector("#" + controller.Enter.open + "-drawer");
        drawer.classList.add("open");
        return true;
    }
    
    return false

}


/*------------------------------------------------------------------------------------------------
                                            Main action
------------------------------------------------------------------------------------------------*/

// listening to key ups as well as downs allows the recording of multiple inputs occuring at once
document.onkeyup = function (event) {
    controller[event.key].pressed = false
}

// MAIN FUNCTION - triggers when a key is pressed
document.onkeydown = function (event) {
    controller[event.key].pressed = true

    // calls the linked functions of the movement keys that have been pressed
    for (key of Object.keys(controller)) {
        if (controller[key].pressed && key != "Enter") {
            pos = controller[key].func(pos);
        }
    }

    // limits glass from leaving desk
    if (pos.x < 0) pos.x = 0;
    if (pos.x > glass_x_limit) pos.x = glass_x_limit;
    if (pos.y < 0) pos.y = 0;
    if (pos.y > glass_y_limit) pos.y = glass_y_limit;

    // rotates glass handle
    let r = controller.ArrowRight.pressed;
    let l = controller.ArrowLeft.pressed;
    let movement = r || l || controller.ArrowUp.pressed || controller.ArrowDown.pressed;
    if (movement) {
        if (r && !l) {
            handle.classList.remove("left")
            handle.classList.remove("mid")
        }
        else if (r == l) {
            handle.classList.remove("left")
            handle.classList.add("mid")
        }
        else {
            handle.classList.remove("mid")
            handle.classList.add("left")
        }
    }

    // moves glass
    glass.style.left = pos.x + "px";
    glass.style.top = pos.y + "px";

    // varies size of objects according to glass position
    controller.Enter.open = ""
    for (let index = 0; index < objects.length; index++) {
        let x_offset = Math.abs(pos.x - obj_pos[index][0])
        let y_offset = Math.abs(pos.y - obj_pos[index][1])
        let resultant_offset = Math.sqrt(x_offset**2 + y_offset ** 2);

        if (x_offset < glass.clientWidth/2 && y_offset < glass.clientHeight/2) {
            bg_size = (magnified_size - resultant_offset * (magnified_size-unmagnified_size)/(glass.clientWidth/2));
            bg_size = Math.round(bg_size)
        }
        else {
            bg_size = unmagnified_size
        }

        objects[index].style.backgroundSize = bg_size + "px";

        if (bg_size >= (unmagnified_size + magnified_size)/2) {
            controller.Enter.open = objects[index].id;
        }
    }

    console.log(controller.Enter.open);
    console.log(controller.Enter.open.length);

    // calls function to deal with drawers opening & closing
    drawer_open = open_drawer();
    console.log("Drawer open: " + drawer_open);
};