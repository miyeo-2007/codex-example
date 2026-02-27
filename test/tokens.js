const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  it("should mint initial supply to owner and allow owner mint", async function () {
    const [owner, user] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy(owner.address);
    await token.waitForDeployment();

    expect(await token.balanceOf(owner.address)).to.equal(ethers.parseUnits("1000000", 18));

    await token.mint(user.address, ethers.parseUnits("10", 18));
    expect(await token.balanceOf(user.address)).to.equal(ethers.parseUnits("10", 18));
  });
});

describe("MyNFT", function () {
  it("should allow owner to mint sequential token IDs", async function () {
    const [owner, user] = await ethers.getSigners();

    const MyNFT = await ethers.getContractFactory("MyNFT");
    const nft = await MyNFT.deploy(owner.address);
    await nft.waitForDeployment();

    await nft.mint(user.address);
    await nft.mint(owner.address);

    expect(await nft.ownerOf(0)).to.equal(user.address);
    expect(await nft.ownerOf(1)).to.equal(owner.address);
  });
});
