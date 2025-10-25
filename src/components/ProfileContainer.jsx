import React from "react";
import ProfileHeader from "./ProfileHeader";
import ProfileStats from "./ProfileStats";

function ProfileContainer() {
  const user = {
    name: "Afiya Hussain",
    image: "https://i.pinimg.com/1200x/f0/b9/50/f0b9505dc7ecb9110bdf7ab9fccc6431.jpg", 
    followers: 1500,
    posts: 30,
    likes: 600,
  };
  return (
    <div className="profile-container">
      <ProfileHeader name={user.name} image={user.image} />
      <ProfileStats followers={user.followers} posts={user.posts} likes={user.likes} />
    </div>
  );
}

export default ProfileContainer;