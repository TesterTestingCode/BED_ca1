# Starter Repository for Assignment
You are required to build your folder structures for your project.

What are the endpoints, how to pass in

ENDPOINT BASIC SPECS

# User Endpoints

1: Post /users
    Details: Create a new user by providing their username in the request body. Upon successful creation, the response should include the newly generated user_id
    Example Req:
    {
    "username": " socuser321"
    }
    Example Res:
    {
    "user_id": 1,
    "username": " socuser321",
    "points": 0
    }
    Success Code:201
    Error Code(s):
    If the provided username is already associated with another user, return 409
    Conflict.
    If the request body is missing username, return 400 Bad Request.

2: Get /users
    Details: Retrieve a list of all users with their respective user_id , username, and points
    Example Res:
    [
    {
    "user_id": 1,
    "username": "socuser321",
    "points": 0
    },
    {
    "user_id": 2,
    "username": "wellnessKing",
    "points": 0
    }
    ]
    Success Code:200

3: GET /users/{user_id}
    Details: Retrieve details of a specific user by providing their user_id . The response should include username, and points earned by the user
    Example Res:
    {
    "user_id": 1,
    "username": "socuser321",
    "points ": 10
    }
    Success Code:200
    Error Code(s):
    If the requested user_id does not exist, return 404 Not Found

4: PUT /users/{user_id}
    Details: Update user details by providing user_id in the URL and updating username in the request body
    Example Req:
    {
    "username": "superSOC",
    "points": 100
    }
    Example Res:
    {
    "user_id": 1,
    "username": " superSOC ",
    "points ": 100
    }
    Success Code: 200
    Error Code(s): 
    If the requested user_id does not exist, return 404 Not Found.
    If the provided username is already associated with another user, return 409
    Conflict.

# Challenge Endpoints

5: Post /challenges
    Details: Create a new wellness challenge by providing user_id , description and points in the
    request body. Upon successful creation, the response should include the newly
    generated challenge_id, the user_id will be inserted as creator_id .
    Example Req:
    {
    "description": "Sleep like a boss – Get 7+ hours of sleep ",
    "user_id": 1,
    "points": 50
    }
    Example Res:
    {
    "challenge _id": 1,
    "description": “Sleep like a boss – Get 7+ hours of sleep”,
    "creator_id ": 1,
    "points": 50
    }
    Success Code:201
    Error Code(s):
    If the request body is missing question or user_id , return 400 Bad Request

6: Get /challenges
    Details: Retrieve a list of all challenges with their respective challenge_id , description , and creator_id 
    Example Res:
    [
    {
    "challenge _id": 1,
    "description": "Sleep like a boss – Get 7+ hours of sleep”,
    "creator_id ": 1,
    "points": 10
    },
    {
    " challenge _id": 2,
    " description ": "Stairs over elevator? Respect. – Take the stairs today”,
    "creator_id ": 1
    "points": 20
    }
    ]
    Success Code:200

7: DELETE /challenges/{challenge_id}
    Details: Delete a challenge by providing its challenge_id . The challenges's associated user
    completions, if any, should also be deleted. 
    Success Code:204
    Error Code(s):404,If the requested challenge_id does not exist

8: PUT /challenges/{challenge_id}
    Details: Update challenge details by providing challenge_id in the URL and updating the
    wellness challenge in the request body.
    Example Req:
    {
    "user_id": 1,
    "description": "Sleep like a boss – Get 7+ hours of sleep",
    "points": 75    
    }
    Example Res:
    {
    "challenge _id": 1,
    "description": "Sleep like a boss – Get 7+ hours of sleep”,
    "creator_id ": 1
    "points": 75
    }
    Success Code:200
    Error Code(s):
    If the requested challenge_id does not exist, return 404 Not Found.
    If the request body is missing challenge description, points or user_id, return
    400 Bad Request.
    If creator_id is different, return 403 Forbidden due to not correct owner.

9: POST /challenges/{challenge_id}
    Details: Create a completion record from a user (marking a challenge complete) by providing
    challenge_id in URL parameter and user_id, and details in the request body. Details is
    some input the user can give about the challenge, whether they enjoyed it etc
    Example Req:
    {
    "user_id": 1,
    "details": "Sleep is your brain’s way of saying ‘BRB, upgrading.’ Don’t skip the update!"
    }
    Example Res:
    {
    "completion_id": 1
    "challenge_id": 1
    "user_id": 1
    "details": "Sleep is your brain’s way of saying ‘BRB, upgrading.’ Don’t skip the update!"
    }
    Success Code:201
    Error Code(s):
    If the requested user_id or challenge_id does not exist, return 404 Not Found.
    Points (and currency) should be rewarded accordingly. User's pet equipped should also 'level up'.

10. GET /challenges/{challenge_id}
    Details: Retrieve list of users who attempted a particular challenge by providing its challenge_id. The response should include user_id, and details.
    Example Res:
    [{
    "user_id": 2
    "details": "Sleep is your brain’s way of saying ‘BRB, upgrading.’ Don’t skip the update!"
    },
    {
    "user_id": 3
    "details": "Sleep is for the wise who don’t want to look like a zombie in 4K.”
    }]
    Success Code:200
    Error Code: If the requested challenge_id does not have any user attempts, return 404 Not Found.  

# Extra Endpoints

# Pet Endpoints

11. GET /users/{user_id}/pets
    Details: Retrieve list of pets owned by a user by providing a
    user_id.
    Example Res:
    [
    {
        "id": 1,
        "name": "Ant",
        "pet_id": 1,
        "user_id": 1,
        "modifier": 1
    },
    {
        "id": 5,
        "name": "Dog",
        "pet_id": 2,
        "user_id": 1,
        "modifier": 3
    }
    ]
    Success Code:200
    Error Code(s):
    If the requested user_id does exist or user does not own any pets, return 404 Not Found.  

12. GET /users/{user_id}/pet-equiped
    Details: Retrieve details of pet equipped by user.
    Example Res:
    {
    "id": 1,
    "name": "Ant",
    "pet_id": 1,
    "user_id": 1,
    "modifier": 1
}
    Success Code:200
    Error Code(s):
    If the requested user_id, return 404 Not Found.  

13. PUT /users/{user_id}/pets/{pet_id}
    Details: Update users pet equipped by providing user and pet id in the URL.
    Example Res:
    {
    "user_id": 1,
    "username": "Ash",
    "points": 0,
    "currency": 0,
    "pet_equiped": 5
}
    Success Code:200
    Error Code(s):
    If the requested user_id does not exist or user does not own pet with the pet_id, return 400 bad request.  

# Shop Endpoints

14. GET /shops
    Details: Retrieve list of pets currently being sold. The response should include id of pets being sold.
    Example Res:
    [
    {
        "id": 1,
        "name": "Ant",
        "price": 0,
        "modifier": 1
    },
    {
        "id": 2,
        "name": "Dog",
        "price": 100,
        "modifier": 3
    }
]
    Success Code:200

15. Post /shops
    Details: Create a new pet for sale by providing. Upon successful creation, the response should include the newly generated id.
    Example Req:
    {
        "name": "Cat",
        "price": 100,
        "modifier": 2
    }
    Example Res:
    {
    "id": 3,
    "name": "Cat",
    "price": 100,
    "modifier": 2
}
    Success Code:201
    Error Code(s):
    If the requested return 400 Bad Request if the body is missing name, price or modifier.

16. Put /shops/{pet_id}
    Details: Update pet for sale by providing name, price and modifier.
    Example Req:
    {
    "name": "Cat",
    "price": 200,
    "modifier": 2
    }
    Example Res:
    {
    "id": 3,
    "name": "Cat",
    "price": 200,
    "modifier": 2
    }
    Success Code:200
    Error Code(s):
    If the requested id does not exist, return 404 Not exist
    If the req.body is missing things, return 400 bad request Found. 

17. DELETE /shops/{pet_id}
    Details: Delete a pet from the shop to take it off sale by providing its id.
    Example Res:
 
    Success Code:204
    Error Code(s):
    If the requested id does not exist, return 404 Not Found.  
    
18. POST /shops/users/{user_id}/pets/{pet_id}
    Details: Create a owner record for a user (marking a pet being sold) by providing id and pet_id in URL parameter. The response should include id of the new owner record.
    Example Res:
    [
        "id": 6,
        "name": "Dog",
        "pet_id":2,
        "user_id":2,
        "modifier":3
    ]
    Success Code:201
    Error Code(s):
    If the requested user_id or pet_id does not exist, return 404 Not Found.  
    If the user already owns the pet, return 409 Conflict.
    If the user does not have enough money to buy the pet for sale, return 406 Not Acceptable.

# User Endpoints

19. GET /users/rankings/points
    Details: Retrieve list of users in order of descending points. The response should include user_id and number of points.
    Example Res:
    [
    {
        "user_id": 1,
        "points": 300
    },
    {
        "user_id": 2,
        "points": 200
    },
    {
        "user_id": 3,
        "points": 100
    },
    {
        "user_id": 4,
        "points": 100
    },
    {
        "user_id": 5,
        "points": 0
    }
    ]
    Success Code:200

20. GET /users/rankings/wealth
    Details: Retrieve list of users in order of descending wealth. The response should include user_id and money.
    Example Res:
    [
    {
        "user_id": 1,
        "money": 300
    },
    {
        "user_id": 2,
        "money": 300
    },
    {
        "user_id": 3,
        "money": 300
    },
    {
        "user_id": 4,
        "money": 300
    },
    {
        "user_id": 5,
        "money": 0
    }
    ]
    Success Code:200
    
21. GET /users/rankings/pets
    Details: Retrieve list of users in order of descending amount of pets. The response should include user_id and number of pets owned.
    Example Res:
    [
    {
        "user_id": 1,
        "NUM_OF_PETS_OWNED": 2
    },
    {
        "user_id": 2,
        "NUM_OF_PETS_OWNED": 1
    },
    {
        "user_id": 3,
        "NUM_OF_PETS_OWNED": 1
    },
    {
        "user_id": 4,
        "NUM_OF_PETS_OWNED": 1
    }
    ]
    Success Code:200