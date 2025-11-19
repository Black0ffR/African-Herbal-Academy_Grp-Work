const Logo = ({ width = 40, height = 40, className = '' }) => {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 64 64" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Mortar base */}
      <path 
        d="M18 42 C18 42, 20 50, 32 50 C44 50, 46 42, 46 42 L46 38 L18 38 Z" 
        fill="currentColor"
        opacity="0.9"
      />
      
      {/* Mortar bowl */}
      <path 
        d="M16 38 L48 38 C48 38, 50 32, 50 28 C50 20, 46 16, 32 16 C18 16, 14 20, 14 28 C14 32, 16 38, 16 38 Z" 
        fill="currentColor"
      />
      
      {/* Pestle */}
      <path 
        d="M38 8 L42 6 L44 8 L40 28 L36 28 Z" 
        fill="currentColor"
        opacity="0.8"
      />
      
      {/* Leaf accent 1 */}
      <path 
        d="M20 22 Q18 18, 22 16 Q24 18, 23 22 Z" 
        fill="currentColor"
        opacity="0.6"
      />
      
      {/* Leaf accent 2 */}
      <path 
        d="M28 20 Q26 16, 30 14 Q32 16, 31 20 Z" 
        fill="currentColor"
        opacity="0.6"
      />
      
      {/* Leaf accent 3 */}
      <path 
        d="M40 24 Q42 20, 46 22 Q44 24, 42 26 Z" 
        fill="currentColor"
        opacity="0.6"
      />
      
      {/* Inner mortar detail */}
      <ellipse 
        cx="32" 
        cy="26" 
        rx="12" 
        ry="6" 
        fill="currentColor"
        opacity="0.3"
      />
    </svg>
  );
};

export default Logo;
