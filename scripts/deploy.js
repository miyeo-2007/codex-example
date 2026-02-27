const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const token = await MyToken.deploy(deployer.address);
  await token.waitForDeployment();

  const MyNFT = await hre.ethers.getContractFactory("MyNFT");
  const nft = await MyNFT.deploy(deployer.address);
  await nft.waitForDeployment();

  console.log("MyToken deployed to:", await token.getAddress());
  console.log("MyNFT deployed to:", await nft.getAddress());

  const mintTx = await token.mint(deployer.address, hre.ethers.parseUnits("1000", 18));
  await mintTx.wait();
  console.log("Minted 1000 MLT to deployer");

  const nftMintTx = await nft.mint(deployer.address);
  await nftMintTx.wait();
  console.log("Minted NFT #0 to deployer");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
