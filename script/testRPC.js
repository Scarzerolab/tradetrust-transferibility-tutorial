const RPC = "http://46.250.244.219:8989";              

async function getBlockNumber() {
  const res = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "eth_blockNumber",
      params: []
    })
  });

  const { result } = await res.json();
  console.log(parseInt(result, 16));
}

getBlockNumber();