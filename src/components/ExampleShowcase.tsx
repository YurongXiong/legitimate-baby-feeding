import React from 'react';

const ExampleCard: React.FC<{
  imageUrl: string;
  subtitles: string[];
  description: string;
}> = ({ imageUrl, subtitles, description }) => {
  return (
    <div className="flex flex-col w-full max-w-[320px] shadow-lg rounded-lg overflow-hidden transition-transform hover:scale-105 duration-300">
      {/* Main Image */}
      <div className="relative aspect-video w-full overflow-hidden">
        <img 
          src={imageUrl} 
          alt="Example" 
          className="w-full h-full object-cover"
        />
        {/* First subtitle overlay on the main image */}
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <span className="inline-block px-2 py-1 text-white text-xs sm:text-sm font-medium" style={{ textShadow: '1px 1px 2px black' }}>
            {subtitles[0]}
          </span>
        </div>
      </div>

      {/* Stitched Strips */}
      {subtitles.slice(1).map((text, index) => (
        <div 
          key={index} 
          className="w-full h-12 relative overflow-hidden border-t border-white/20"
        >
          {/* Background is the bottom part of the image repeated */}
          <div 
            className="absolute inset-0 bg-cover bg-bottom filter brightness-90"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="inline-block px-2 text-white text-xs sm:text-sm font-medium" style={{ textShadow: '1px 1px 2px black' }}>
              {text}
            </span>
          </div>
        </div>
      ))}
      
      {/* Description Footer */}
      <div className="bg-white p-3 border-t border-gray-100">
        <p className="text-sm text-gray-600 text-center font-medium">{description}</p>
      </div>
    </div>
  );
};

export const ExampleShowcase: React.FC = () => {
  // Using the Trae image generation API format
  const image1 = "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cinematic%20close%20up%20shot%20of%20a%20man%20looking%20at%20sunset%2C%20warm%20lighting%2C%20emotional%2C%204k%20movie%20scene&image_size=landscape_16_9";
  const image2 = "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cyberpunk%20city%20street%20at%20night%20raining%20neon%20lights%20blade%20runner%20style%204k&image_size=landscape_16_9";
  const image3 = "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=classic%20romance%20movie%20scene%20couple%20talking%20in%20paris%20cafe%20black%20and%20white%20photography&image_size=landscape_16_9";

  const examples = [
    {
      imageUrl: image1,
      subtitles: [
        "I've been waiting for this moment.",
        "To finally see the sun rise again.",
        "It's more beautiful than I imagined."
      ],
      description: "经典电影对白 / Classic Movie Dialogue"
    },
    {
      imageUrl: image2,
      subtitles: [
        "The system is offline.",
        "We have to go manual.",
        "There is no other choice."
      ],
      description: "科幻动作场景 / Sci-Fi Action Scene"
    },
    {
      imageUrl: image3,
      subtitles: [
        "Do you remember that day?",
        "The coffee tasted like rain.",
        "I never forgot it."
      ],
      description: "复古胶片风格 / Vintage Film Style"
    }
  ];

  return (
    <section className="w-full py-12 bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900">示例展示</h2>
          <p className="text-gray-500 mt-2">Create beautiful stitched subtitles in seconds</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-5">
          {examples.map((ex, i) => (
            <ExampleCard 
              key={i} 
              imageUrl={ex.imageUrl} 
              subtitles={ex.subtitles} 
              description={ex.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
