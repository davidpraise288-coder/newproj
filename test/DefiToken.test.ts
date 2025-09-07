import { expect } from "chai";
import { ethers } from "hardhat";
import { DefiToken } from "../typechain-types";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

describe("DefiToken", function () {
  let defiToken: DefiToken;
  let owner: SignerWithAddress;
  let addr1: SignerWithAddress;
  let addr2: SignerWithAddress;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const DefiToken = await ethers.getContractFactory("DefiToken");
    defiToken = await DefiToken.deploy();
    await defiToken.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await defiToken.owner()).to.equal(owner.address);
    });

    it("Should assign the initial supply to the owner", async function () {
      const ownerBalance = await defiToken.balanceOf(owner.address);
      expect(await defiToken.totalSupply()).to.equal(ownerBalance);
    });

    it("Should have correct name and symbol", async function () {
      expect(await defiToken.name()).to.equal("DeFi Protocol Token");
      expect(await defiToken.symbol()).to.equal("DPT");
    });

    it("Should set owner as initial minter", async function () {
      expect(await defiToken.minters(owner.address)).to.be.true;
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint tokens", async function () {
      const mintAmount = ethers.parseEther("1000");
      await expect(defiToken.mint(addr1.address, mintAmount))
        .to.emit(defiToken, "Transfer")
        .withArgs(ethers.ZeroAddress, addr1.address, mintAmount);
      
      expect(await defiToken.balanceOf(addr1.address)).to.equal(mintAmount);
    });

    it("Should not allow non-minters to mint", async function () {
      const mintAmount = ethers.parseEther("1000");
      await expect(
        defiToken.connect(addr1).mint(addr2.address, mintAmount)
      ).to.be.revertedWith("DefiToken: caller is not a minter");
    });

    it("Should not allow minting above max supply", async function () {
      const maxSupply = await defiToken.MAX_SUPPLY();
      const currentSupply = await defiToken.totalSupply();
      const excessAmount = maxSupply - currentSupply + ethers.parseEther("1");
      
      await expect(
        defiToken.mint(addr1.address, excessAmount)
      ).to.be.revertedWith("DefiToken: max supply exceeded");
    });
  });

  describe("Minter Management", function () {
    it("Should allow owner to add minter", async function () {
      await expect(defiToken.addMinter(addr1.address))
        .to.emit(defiToken, "MinterAdded")
        .withArgs(addr1.address);
      
      expect(await defiToken.minters(addr1.address)).to.be.true;
    });

    it("Should allow owner to remove minter", async function () {
      await defiToken.addMinter(addr1.address);
      await expect(defiToken.removeMinter(addr1.address))
        .to.emit(defiToken, "MinterRemoved")
        .withArgs(addr1.address);
      
      expect(await defiToken.minters(addr1.address)).to.be.false;
    });

    it("Should not allow non-owner to add minter", async function () {
      await expect(
        defiToken.connect(addr1).addMinter(addr2.address)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("Blacklisting", function () {
    beforeEach(async function () {
      // Give addr1 some tokens
      await defiToken.transfer(addr1.address, ethers.parseEther("100"));
    });

    it("Should allow owner to blacklist address", async function () {
      await expect(defiToken.blacklistAddress(addr1.address))
        .to.emit(defiToken, "AddressBlacklisted")
        .withArgs(addr1.address);
      
      expect(await defiToken.blacklisted(addr1.address)).to.be.true;
    });

    it("Should prevent blacklisted address from transferring", async function () {
      await defiToken.blacklistAddress(addr1.address);
      
      await expect(
        defiToken.connect(addr1).transfer(addr2.address, ethers.parseEther("10"))
      ).to.be.revertedWith("DefiToken: account is blacklisted");
    });

    it("Should prevent transfers to blacklisted address", async function () {
      await defiToken.blacklistAddress(addr2.address);
      
      await expect(
        defiToken.connect(addr1).transfer(addr2.address, ethers.parseEther("10"))
      ).to.be.revertedWith("DefiToken: account is blacklisted");
    });

    it("Should allow owner to unblacklist address", async function () {
      await defiToken.blacklistAddress(addr1.address);
      await expect(defiToken.unblacklistAddress(addr1.address))
        .to.emit(defiToken, "AddressUnblacklisted")
        .withArgs(addr1.address);
      
      expect(await defiToken.blacklisted(addr1.address)).to.be.false;
    });
  });

  describe("Pausable", function () {
    beforeEach(async function () {
      await defiToken.transfer(addr1.address, ethers.parseEther("100"));
    });

    it("Should allow owner to pause transfers", async function () {
      await defiToken.pause();
      
      await expect(
        defiToken.connect(addr1).transfer(addr2.address, ethers.parseEther("10"))
      ).to.be.revertedWith("Pausable: paused");
    });

    it("Should allow owner to unpause transfers", async function () {
      await defiToken.pause();
      await defiToken.unpause();
      
      await expect(
        defiToken.connect(addr1).transfer(addr2.address, ethers.parseEther("10"))
      ).to.not.be.reverted;
    });

    it("Should not allow non-owner to pause", async function () {
      await expect(
        defiToken.connect(addr1).pause()
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("Burning", function () {
    beforeEach(async function () {
      await defiToken.transfer(addr1.address, ethers.parseEther("100"));
    });

    it("Should allow token holders to burn their tokens", async function () {
      const burnAmount = ethers.parseEther("50");
      const initialBalance = await defiToken.balanceOf(addr1.address);
      
      await expect(defiToken.connect(addr1).burn(burnAmount))
        .to.emit(defiToken, "Transfer")
        .withArgs(addr1.address, ethers.ZeroAddress, burnAmount);
      
      expect(await defiToken.balanceOf(addr1.address))
        .to.equal(initialBalance - burnAmount);
    });

    it("Should decrease total supply when burning", async function () {
      const burnAmount = ethers.parseEther("50");
      const initialSupply = await defiToken.totalSupply();
      
      await defiToken.connect(addr1).burn(burnAmount);
      
      expect(await defiToken.totalSupply())
        .to.equal(initialSupply - burnAmount);
    });
  });
});