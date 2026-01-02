import Link from "next/link";
import React from "react";

const StoryCard = ({ story }) => {
  const {
    name,
    description,
    company,
    experience,
    skills,
    story: fullStory,
    about,
    img,
  } = story;

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
      {/* Image */}
      <img
        src={img}
        alt={name}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold">{name}</h3>

        <p className="text-sm text-gray-500 mb-2">
          {company} • {experience}
        </p>

        <p className="text-gray-700 text-sm mb-3">
          {description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Story Preview */}
        <p className="text-gray-600 text-sm line-clamp-4 mb-3">
          {fullStory}
        </p>

        {/* About */}
        <p className="text-xs text-gray-500 italic mb-4">
          {about}
        </p>

        {/* Full Width Button */}
        <Link
          href={`/stories/${story.id}`}
          className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Read Full Story
        </Link>
      </div>
    </div>
  );
};

export default StoryCard;
