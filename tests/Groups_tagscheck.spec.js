var {test} = require('@playwright/test');

test.describe('group1', function(){

//describe is a playwrite function to create group, with this we can create multiple or single groups. 

    test("test1", async function () {

        console.log("test 1, group1");
    })

    test("test2", async function () {
        
        console.log("test 2 , group1")
    })

    test("test3", async function () {
        
        console.log("test 1 , group1")
    })


})

test.describe('group2', function(){

    test("test1", async function () {

        console.log("test 1, group2");
    })

    test("test2", async function () {
        
        console.log("test 2 , group2")
    })

    test("test3", async function () {
        
        console.log("test 1 , group2")
    })


})

test.describe('group3', function(){

    test("test1", async function () {

        console.log("test 1, group3");
    })

    test("test2", async function () {
        
        console.log("test 2 , group3")
    })

    test("test3", async function () {
        
        console.log("test 1 , group3")
    })


})

//--grep is a keyword to run execution on the terminal to execute the group