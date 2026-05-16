import React from 'react';

/**
 * @param {string} requiredPermission - လိုအပ်သော permission (ဥပမာ- 'api.view_movie')
 * @param {React.ReactNode} children - ခွင့်ပြုချက်ရှိရင် ပြပေးမယ့် Component / Menu Item
 */
const HasPermission = ({ requiredPermission, children }) => {
  try {
    // LocalStorage ထဲက permissions array ကို ဆွဲထုတ်ယူမယ်
    const userPermissions = JSON.parse(localStorage.getItem("permissions") || "[]");

    // ကာယကံရှင်မှာ အဲဒီ permission ရှိမရှိ စစ်ဆေးတယ်
    const hasAccess = userPermissions.includes(requiredPermission);

    // ခွင့်ပြုချက်ရှိရင် ခရီးဆက်မယ်၊ မရှိရင် ဘာမှမပြဘူး
    if (hasAccess) {
      return <>{children}</>;
    }
    return null;
    
  } catch (e) {
    console.error("Error parsing permissions from localStorage", e);
    return null;
  }
};

export default HasPermission;