function isReleased(a){if(a.releaseApproved!==true||typeof a.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(a.date))return false;const d=new Date(a.date);return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===a.date;}
module.exports={isReleased};
