const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    const ok = true;
    if (ok) {
      resolve("데이터 로드 성공");
    } else {
      reject(new Error("데이터 로드 실패"));
    }
  }, 1000);
});
 
p
  .then((result) => console.log(result)) // 성공 시 실행
  .catch((error) => console.error(error)) // 실패 시 실행
  .finally(() => console.log("작업 종료")); // 성공·실패 무관하게 항상 실행