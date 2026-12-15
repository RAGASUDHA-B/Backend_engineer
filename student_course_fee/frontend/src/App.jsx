import React,{useEffect,useState} from "react";

import {
  createFee,
  getAllFee,
  getFeeById,
  updateFeeById,
  deleteFeeById,
} from "./api/fees";