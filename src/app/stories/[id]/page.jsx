import Link from "next/link";
import React from "react";

const StoryDetailsPage = async ({ params }) => {
  const { id } = await params;

  const devStories = [
    {
      id: 1,
      name: "Rahim Uddin",
      description:
        "Passionate MERN Stack Developer focused on scalable applications.",
      company: "TechNova Solutions",
      experience: "3 Years",
      skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
      story:
        "Rahim Uddin তার প্রোগ্রামিং যাত্রা শুরু করে কলেজ জীবনে, যখন সে প্রথমবার একটি সাধারণ HTML ফাইল তৈরি করে ব্রাউজারে ওপেন করেছিল। শুরুতে সে বুঝতেই পারত না কেন কোড কাজ করছে না। CSS ঠিকভাবে কাজ না করলে সে ঘণ্টার পর ঘণ্টা চেষ্টা করত। অনেক সময় হতাশ হয়ে মনে হতো প্রোগ্রামিং তার জন্য না। কিন্তু প্রতিদিন অল্প অল্প করে শেখার অভ্যাস তাকে এগিয়ে নিয়ে যায়। JavaScript শেখার পর সে বুঝতে পারে কীভাবে একটি ওয়েবসাইট ব্যবহারকারীর সাথে কথা বলে। React শেখার সময় component, props আর state তার কাছে জটিল মনে হতো, কিন্তু বারবার প্র্যাকটিস করে সে বিষয়গুলো আয়ত্ত করে নেয়। Backend হিসেবে Node.js ও MongoDB শেখার পর সে সম্পূর্ণ একটি অ্যাপ্লিকেশন একা তৈরি করতে সক্ষম হয়। বর্তমানে Rahim একটি সফটওয়্যার কোম্পানিতে কাজ করছে, যেখানে সে real-world সমস্যা সমাধান করে এবং প্রতিদিন নতুন কিছু শিখছে।",
      about: "Rahim একজন ধৈর্যশীল ও পরিশ্রমী ডেভেলপার।",
      img: "https://i.ibb.co/2d0ZP0K/dev1.png",
    },
    {
      id: 2,
      name: "Nusrat Jahan",
      description: "Frontend developer with strong UI/UX sense.",
      company: "Creative Byte Ltd.",
      experience: "2 Years",
      skills: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "React"],
      story:
        "Nusrat Jahan সবসময় রঙ, ডিজাইন আর লেআউট নিয়ে কাজ করতে ভালোবাসত। শুরুতে সে শুধু ডিজাইন টুল ব্যবহার করে UI বানাত, কিন্তু তার মনে প্রশ্ন জাগত—এই ডিজাইন যদি বাস্তবে ওয়েবসাইটে রূপ দেওয়া যেত! সেখান থেকেই তার কোডিং শেখার আগ্রহ তৈরি হয়। HTML এবং CSS শেখার সময় সে প্রতিদিন নতুন নতুন layout বানাত। Tailwind CSS শেখার পর তার কাজ আরও দ্রুত এবং সুন্দর হয়ে ওঠে। JavaScript শেখার সময় logic বুঝতে সমস্যা হলেও সে হাল ছাড়েনি। React শেখার মাধ্যমে সে আধুনিক এবং dynamic UI তৈরি করতে সক্ষম হয়। বর্তমানে Nusrat ব্যবহারকারী-বান্ধব এবং responsive ওয়েবসাইট তৈরিতে দক্ষ।",
      about:
        "Nusrat বিশ্বাস করে ভালো ডিজাইন ব্যবহারকারীর অভিজ্ঞতা বদলে দিতে পারে।",
      img: "https://i.ibb.co/vYp5K7Z/dev2.png",
    },
    {
      id: 3,
      name: "Sajid Hasan",
      description: "Backend-focused developer and API specialist.",
      company: "DataCore Systems",
      experience: "4 Years",
      skills: ["Node.js", "Express", "MongoDB", "JWT", "REST API"],
      story:
        "Sajid Hasan শুরু থেকেই backend এবং logic নিয়ে কাজ করতে আগ্রহী ছিল। সে বুঝতে চেয়েছিল একটি request কীভাবে server এ যায় এবং response হয়ে ফিরে আসে। Node.js শেখার সময় সে অনেক error পেয়েছে, কিন্তু প্রতিটি error তার শেখার পথ আরও পরিষ্কার করেছে। Express দিয়ে API বানানো, MongoDB দিয়ে database design করা—এসব কাজ তার কাছে খুব উপভোগ্য ছিল। Authentication এবং security শেখার পর সে বুঝতে পারে একটি অ্যাপ্লিকেশন কতটা নিরাপদ হওয়া প্রয়োজন। বর্তমানে Sajid বড় প্রজেক্টের backend architecture তৈরি করে এবং নতুন ডেভেলপারদের গাইড করে।",
      about: "Sajid জটিল সমস্যা সমাধান করতে ভালোবাসে।",
      img: "https://i.ibb.co/6Z7z3sN/dev3.png",
    },
    {
      id: 4,
      name: "Mahfuzur Rahman",
      description:
        "Aspiring MERN Stack Developer with strong learning mindset.",
      company: "Internship & Self Projects",
      experience: "1+ Year",
      skills: ["React", "Tailwind CSS", "Node.js", "MongoDB", "Firebase"],
      story:
        "Mahfuzur Rahman একজন self-motivated MERN Stack ডেভেলপার। শুরুতে ইংরেজি ডকুমেন্টেশন বুঝতে তার অনেক কষ্ট হতো, কিন্তু সে প্রতিদিন নতুন শব্দ শেখার অভ্যাস গড়ে তোলে। প্রথমদিকে ছোট ছোট প্রজেক্ট বানিয়ে সে JavaScript আর React শিখেছে। CRUD operation, authentication, role-based access, payment integration—এসব বিষয় বারবার প্র্যাকটিস করে সে আত্মবিশ্বাস অর্জন করে। অনেক সময় কোড কাজ না করলে হতাশ হয়েছে, কিন্তু প্রতিবারই সে সমস্যার সমাধান খুঁজে বের করেছে। তার লক্ষ্য ভবিষ্যতে একজন দক্ষ Full Stack Developer হওয়া।",
      about: "Mahfuzur নিয়মিত শেখায় বিশ্বাস করে।",
      img: "https://i.ibb.co/kxHkZkX/dev4.png",
    },
    {
      id: 5,
      name: "Arif Hossain",
      description: "Junior web developer passionate about clean code.",
      company: "WebSpark Agency",
      experience: "1.5 Years",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      story:
        "Arif Hossain তার প্রোগ্রামিং যাত্রা শুরু করে সাধারণ ওয়েবসাইট বানিয়ে। প্রথমদিকে কোড ছিল অগোছালো এবং বারবার error আসত। ধীরে ধীরে সে clean code এবং proper structure এর গুরুত্ব বুঝতে পারে। React শেখার পর component-based development তার চিন্তাভাবনা বদলে দেয়। এখন সে আগের চেয়ে অনেক বেশি confident এবং organized ভাবে কাজ করতে পারে।",
      about: "Arif ভালো practice ফলো করতে পছন্দ করে।",
      img: "https://i.ibb.co/Y8p1WZx/dev5.png",
    },
    {
      id: 6,
      name: "Tanjila Akter",
      description: "Frontend developer who loves animations and UX.",
      company: "UI Labs",
      experience: "2.5 Years",
      skills: ["React", "Tailwind CSS", "Framer Motion"],
      story:
        "Tanjila Akter মনে করে একটি ওয়েবসাইট শুধু কাজ করলেই যথেষ্ট না, সেটি দেখতে ভালো এবং ব্যবহার করতে সহজ হওয়া দরকার। Animation শেখার সময় সে বুঝতে পারে ছোট ছোট motion কিভাবে ব্যবহারকারীর মনোযোগ ধরে রাখতে সাহায্য করে। React animation library ব্যবহার করে সে modern UI তৈরি করে থাকে।",
      about: "Tanjila UX কে সবচেয়ে বেশি গুরুত্ব দেয়।",
      img: "https://i.ibb.co/4fMZc1m/dev6.png",
    },
    {
      id: 7,
      name: "Imran Khan",
      description: "Full Stack Developer with strong problem-solving skills.",
      company: "NextGen IT",
      experience: "3.5 Years",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      story:
        "Imran Khan frontend দিয়ে শুরু করলেও পরে backend শেখার সিদ্ধান্ত নেয়। Full Stack হিসেবে কাজ করতে গিয়ে সে বুঝতে পারে পুরো সিস্টেম কীভাবে একসাথে কাজ করে। বিভিন্ন সমস্যার সমাধান করতে গিয়ে তার problem-solving skill আরও শক্তিশালী হয়। বর্তমানে সে scalable application তৈরি করছে।",
      about: "Imran শেখাকে চ্যালেঞ্জ হিসেবে নেয়।",
      img: "https://i.ibb.co/F8W2J3r/dev7.png",
    },
    {
      id: 8,
      name: "Farzana Yasmin",
      description: "Junior MERN developer eager to grow.",
      company: "Startup Projects",
      experience: "1 Year",
      skills: ["JavaScript", "React", "Node.js", "MongoDB"],
      story:
        "Farzana Yasmin শুরুতে প্রোগ্রামিংকে ভয় পেত। কিন্তু ধীরে ধীরে basic JavaScript শেখার পর তার আত্মবিশ্বাস বাড়ে। React এবং Node.js শেখার মাধ্যমে সে পুরো MERN Stack সম্পর্কে ধারণা পায়। প্রতিটি প্রজেক্ট তাকে এক ধাপ করে এগিয়ে নিয়ে গেছে।",
      about: "Farzana ভবিষ্যতে বড় ডেভেলপার হতে চায়।",
      img: "https://i.ibb.co/xLqVb9d/dev8.png",
    },
    {
      id: 9,
      name: "Rashed Mahmud",
      description: "Backend developer with database expertise.",
      company: "CloudSoft",
      experience: "5 Years",
      skills: ["Node.js", "MongoDB", "MySQL"],
      story:
        "Rashed Mahmud দীর্ঘ সময় ধরে backend নিয়ে কাজ করছে। সে বড় ডেটা, performance optimization এবং scalable system design নিয়ে বাস্তব অভিজ্ঞতা অর্জন করেছে। বিভিন্ন production issue সমাধান করে সে নিজেকে আরও দক্ষ করেছে।",
      about: "Rashed performance নিয়ে কাজ করতে ভালোবাসে।",
      img: "https://i.ibb.co/4Jw0cWZ/dev9.png",
    },
    {
      id: 10,
      name: "Saif Ahmed",
      description: "Enthusiastic web developer and fast learner.",
      company: "Freelance",
      experience: "2 Years",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      story:
        "Saif Ahmed ফ্রিল্যান্সিং দিয়ে তার ক্যারিয়ার শুরু করে। বিভিন্ন ক্লায়েন্টের সাথে কাজ করতে গিয়ে সে বাস্তব অভিজ্ঞতা অর্জন করেছে। সময়মতো কাজ ডেলিভারি এবং ভালো কমিউনিকেশন তার আত্মবিশ্বাস বাড়িয়েছে। বর্তমানে সে নিজেকে একজন দক্ষ web developer হিসেবে গড়ে তুলছে।",
      about: "Saif নিয়মিত শেখায় বিশ্বাস করে।",
      img: "https://i.ibb.co/W2Z0K6Y/dev10.png",
    },
  ];

  const story = devStories.find((story) => story.id === Number(id));
  if (!story) {
    return <h2>Story Not Found</h2>;
  }

  return (
    <div className="mx-96 group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={story.img}
          alt={story.name}
          className="w-full h-52 sm:h-56 object-cover transform group-hover:scale-105 transition duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Name on Image (mobile feel premium) */}
        <h3 className="absolute bottom-4 left-4 text-white text-xl font-semibold">
          {story.name}
        </h3>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Company & Experience */}
        <p className="text-sm text-gray-500 mb-2">
          {story.company} • {story.experience}
        </p>

        {/* Description */}
        <p className="text-gray-700 text-sm mb-4">{story.description}</p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {story.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Story Preview */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-4 mb-4">
          {story.story}
        </p>

        {/* About */}
        <p className="text-xs text-gray-500 italic mb-6">{story.about}</p>

        {/* Button (always bottom) */}
        <Link
          href="/stories"
          className="mt-auto block w-full text-center bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition"
        >
          ← Back to Stories
        </Link>
      </div>
    </div>
  );
};

export default StoryDetailsPage;
