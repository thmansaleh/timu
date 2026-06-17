export async function POST(request) {
  const body = await request.json();
  const { plateNo, plateCodeId,plateCat='2',plateSrcCode='DXB' } = body;

  const response = await fetch(
    "https://www.dubaipolice.gov.ae/dpapp/finespayment/searchFines",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://www.dubaipolice.gov.ae/app/services/fine-payment",
        Origin: "https://www.dubaipolice.gov.ae",
      },
      body: JSON.stringify({ inquiryType: 3, plateNo, plateCodeId, plateCat, plateSrcCode }),
    }
  );

  const data = await response.json();
  return Response.json(data, { status: response.status });
}
