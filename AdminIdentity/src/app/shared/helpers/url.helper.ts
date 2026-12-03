// export function getQueryParam1(prop) {
//   var params = {};
//   var search = decodeURIComponent(window.location.href.slice(window.location.href.indexOf('?') + 1));
//   var definitions = search.split('&');

//   definitions.forEach(function (val, key) {
//     var parts = val.split('=', 2);
//     params[parts[0]] = parts[1];
//   });
//   return (prop && prop in params) ? params[prop] : params;
// }

export function getQueryParam(prop?: string){
  // תואם לוגיקה מקורית: מחזיר map אם אין prop, ומחזיר ערך אם יש
  const params = Object.create(null);

  // תואם לחיתוך המקורי (אבל אפשר גם window.location.search)
  const query = window.location.href.includes('?')
    ? window.location.href.slice(window.location.href.indexOf('?') + 1)
    : '';

  const usp = new URLSearchParams(query);

  usp.forEach((value, key) => {
    // מונע Prototype Pollution
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;

    // תואם למקור: key -> value
    params[key] = value;
  });

  return prop ? params[prop] : params;
}



