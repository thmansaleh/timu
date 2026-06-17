export async function POST(request) {
  const body = await request.json();
  const { plateNo, plateCodeId } = body;

  const response = await fetch(
    "https://www.dubaipolice.gov.ae/dpapp/finespayment/searchFines",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://www.dubaipolice.gov.ae/app/services/fine-payment",
        Origin: "https://www.dubaipolice.gov.ae",
      },
      body: JSON.stringify({ inquiryType: 2, plateNo, plateCodeId }),
    }
  );

  const data = await response.json();
  return Response.json(data, { status: response.status });
}
