const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ArmenianToken", function () {
  let token, owner, user, charity, dex, other;
  let ownerAddr, userAddr, charityAddr, dexAddr;

  beforeEach(async function () {
    [owner, user, charity, dex, other] = await ethers.getSigners();
    ownerAddr = await owner.getAddress();
    userAddr = await user.getAddress();
    charityAddr = await charity.getAddress();
    dexAddr = await dex.getAddress();

    const ArmenianToken = await ethers.getContractFactory("ArmenianToken", owner);
    token = await ArmenianToken.deploy(charityAddr);
    await token.waitForDeployment();
  });

  it("should assign total supply to owner", async function () {
    const totalSupply = await token.totalSupply();
    const ownerBalance = await token.balanceOf(ownerAddr);
    expect(ownerBalance).to.equal(totalSupply);
  });

  it("should update charity wallet", async function () {
    await token.updateCharityWallet(await other.getAddress());
    expect(await token.charityWallet()).to.equal(await other.getAddress());
  });

  it("should allow setting and reading DEX pair", async function () {
    await token.setDexPair(dexAddr, true);
    expect(await token.isDexPair(dexAddr)).to.be.true;
  });

  it("should transfer tokens without charity fee for normal transfer", async function () {
    await token.transfer(userAddr, ethers.parseUnits("1000", 18));
    const userBalance = await token.balanceOf(userAddr);
    expect(userBalance).to.equal(ethers.parseUnits("1000", 18));
  });

  it("should apply 10% charity fee on buy from DEX", async function () {
    await token.setDexPair(dexAddr, true);
    await token.transfer(dexAddr, ethers.parseUnits("1000", 18));

    await token.connect(dex).transfer(userAddr, ethers.parseUnits("100", 18));

    const userBalance = await token.balanceOf(userAddr);
    const charityBalance = await token.balanceOf(charityAddr);

    expect(userBalance).to.equal(ethers.parseUnits("90", 18));
    expect(charityBalance).to.equal(ethers.parseUnits("10", 18));
  });

  it("should not apply charity fee if sender is not a DEX", async function () {
    await token.transfer(userAddr, ethers.parseUnits("100", 18));
    await token.connect(user).transfer(await other.getAddress(), ethers.parseUnits("50", 18));

    const otherBalance = await token.balanceOf(await other.getAddress());
    expect(otherBalance).to.equal(ethers.parseUnits("50", 18));
  });

  it("should apply charity fee on transferFrom if sender is DEX", async function () {
    await token.setDexPair(dexAddr, true);
    await token.transfer(dexAddr, ethers.parseUnits("1000", 18));

    await token.connect(dex).approve(userAddr, ethers.parseUnits("100", 18));
    await token.connect(user).transferFrom(dexAddr, userAddr, ethers.parseUnits("100", 18));

    const userBalance = await token.balanceOf(userAddr);
    const charityBalance = await token.balanceOf(charityAddr);

    expect(userBalance).to.equal(ethers.parseUnits("90", 18));
    expect(charityBalance).to.equal(ethers.parseUnits("10", 18));
  });
});
