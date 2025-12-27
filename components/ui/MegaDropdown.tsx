// src/components/ui/MegaDropdown.js

import Link from "next/link";
import React, { useState } from 'react';
import { FiArrowRight } from "react-icons/fi"; 


interface DropdownItem {
  label: string;
  href: string;
  imagePath?: string; 
}

interface DropdownCategory {
  title: string;
  items: DropdownItem[];
}

interface MegaDropdownProps {
    categories: DropdownCategory[];
    widthClass?: string;
}


export default function MegaDropdown({ categories, widthClass = "w-[750px]" }: MegaDropdownProps) { 
  const customShadow = '4px 4px 0px 0px rgba(0, 0, 0, 1)'; 
  

  const [hoveredImage, setHoveredImage] = useState<string | null>(null); 
  
  const primaryColumn = categories[0];
  const secondaryColumn = categories[1];

  if (!primaryColumn) return null; 

  return (
    <div 
      className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-0 p-8 bg-white rounded-xl shadow-2xl border border-gray-200 
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-300 origin-top 
                  ${widthClass}`}
      style={{ boxShadow: customShadow } as React.CSSProperties}
    >
      <div className="flex flex-row gap-8">
        
        {/* === LEFT COLUMN (Interactive Links: primaryColumn) === */}
        <div className={`flex-1 min-w-[250px] border-r pr-6 border-gray-100`}>
          <h3 className="text-sm font-semibold uppercase text-gray-500 mb-3 border-b pb-1 border-gray-100">
            {primaryColumn.title}
          </h3>
          <ul className="space-y-2">
            {primaryColumn.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <Link 
                  href={item.href} 
                  className="group flex items-center justify-between text-base font-medium text-black hover:text-[#63CFBF] transition-colors"
                
                  onMouseEnter={() => setHoveredImage(item.imagePath || null)}
                  onMouseLeave={() => setHoveredImage(null)}
                >
                  <span>{item.label}</span>
                  <FiArrowRight 
                      className="ml-3 h-4 w-4 text-gray-400 group-hover:text-[#63CFBF] transition-transform duration-200 group-hover:translate-x-1" 
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* === RIGHT COLUMN (Image or Static Links: secondaryColumn) === */}
        {secondaryColumn && (
            <div className={`flex-1 min-w-[270px] pl-6 relative min-h-[200px]`}>
                
               
                {hoveredImage ? (
                    <div className="absolute inset-0 flex items-center justify-center p-2">
                        <img
                            key={hoveredImage} 
                            className="w-full h-full object-cover rounded-lg shadow-md border border-gray-200"
                            src={hoveredImage}
                            alt="Dropdown preview"
                        />
                    </div>
                ) : (
                    // Static Right Column Links: Show secondary column links if no image is hovered
                    <React.Fragment>
                        <h3 className="text-sm font-semibold uppercase text-gray-500 mb-3 border-b pb-1 border-gray-100">
                            {secondaryColumn.title}
                        </h3>
                        <ul className="space-y-2">
                            {secondaryColumn.items.map((item, index) => (
                                <li key={index}>
                                    <Link 
                                        href={item.href} 
                                        className="group flex items-center justify-between text-base font-medium text-black hover:text-[#63CFBF] transition-colors"
                                    >
                                        <span>{item.label}</span>
                                        <FiArrowRight 
                                            className="ml-3 h-4 w-4 text-gray-400 group-hover:text-[#63CFBF] transition-transform duration-200 group-hover:translate-x-1" 
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </React.Fragment>
                )}
            </div>
        )}

      </div>
    </div>
  );
}