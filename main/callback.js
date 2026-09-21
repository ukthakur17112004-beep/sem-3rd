function getUser(id, callback){
    setTimeout(()=>{
        console.log("user Fetched");
        const user ={
            id: 101,
            username :"Utkarsh"
        }
        callback (null, user)
    },1000)
}

function getProfile(id, callback){
    setTimeout(()=> {
        console.log ("Profile Fetched")
        const profile ={
            username : "Utkarsh",
            location: "Delhi"

        }
        callback(null, profile)
    })
}

function getPosts(id, callback) {
    setTimeout(() => {
        console.log("Post Fetched");

        const posts = ["post1", "post2", "post3"];

        callback(null, posts);
    }, 1000);
}

getUser(1, function(error, user) {
    if (error) {
        console.error(error);
        return;
    }

    getProfile(user.id, function(error, profile) {
        if (error) {
            console.error(error);
            return;
        }

        getPosts(profile.username, function(error, posts) {
            if (error) {
                console.error(error);
                return;
            }

            console.log(`Fetched posts ${posts}`);
        });
    });
});